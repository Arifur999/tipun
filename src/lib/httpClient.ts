import "server-only";
import { cookies, headers } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import { isErrorCode, type ErrorCode } from "@/copy/errors";
import { cookiesForApi, lastAddress, readSetCookie } from "@/lib/apiCookies";
import { getEnv } from "@/lib/env";
import { logger } from "@/lib/logger";
import type { ApiResponse, Page } from "@/types/api.types";

/** An API call that did not work, with the reason the page puts into words. */
export class ApiError extends Error {
  constructor(
    readonly code: ErrorCode,
    readonly details: { retryAfter?: number; fields?: string[] } = {},
  ) {
    super(code);
    this.name = "ApiError";
  }
}

/** Tells the API who is on the other side: their login, address and browser. */
async function visitorHeaders(knowsVisitor: boolean) {
  const incoming = await headers();
  return {
    cookie: cookiesForApi(incoming.get("cookie")),
    ...(knowsVisitor && { "x-client-ip": lastAddress(incoming.get("x-forwarded-for")) }),
    "user-agent": incoming.get("user-agent") ?? "",
  };
}

/** What goes along to the API: JSON, or a file as it is */
function bodyOf(body: unknown) {
  if (body === undefined) return {};
  if (body instanceof Blob) return { type: body.type, content: body };
  return { type: "application/json", content: JSON.stringify(body) };
}

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/** What the API says when something did not work */
async function problemIn(res: Response, call: string) {
  const json = (await res.json().catch(() => null)) as ApiResponse<never> | null;
  const code = isErrorCode(json?.code) ? json.code : "SOMETHING_WRONG";
  const isOutage = res.status >= 500 && code !== "SENDING_PAUSED";
  if (code === "SOMETHING_WRONG" || isOutage) logger.error(`${call} answered ${res.status} ${json?.code ?? ""}, request ${json?.requestId ?? "-"}`);
  return new ApiError(code, {
    retryAfter: Number(res.headers.get("retry-after")) || undefined,
    fields: json?.errorSource?.map((source) => source.path),
  });
}

/** How long we wait for an answer */
const USUAL_WAIT = 15_000;

/** Calls the Tipun API from our server. Anything but a success is thrown as an ApiError. */
async function send(method: Method, path: string, body?: unknown, wait = USUAL_WAIT): Promise<Response> {
  const { apiUrl, webAppKey, knowsVisitor } = getEnv();
  const visitor = await visitorHeaders(knowsVisitor);
  // What someone searched for can be a phone number, and those do not belong in our log
  const call = `${method} ${path.split("?")[0]}`;
  if (!apiUrl || !webAppKey) {
    logger.error("API_URL or WEB_APP_KEY is not set, see .env.example");
    throw new ApiError("UNAVAILABLE");
  }

  const { type, content } = bodyOf(body);
  let res: Response;
  try {
    res = await fetch(`${apiUrl}/api/v1${path}`, {
      method,
      headers: { ...visitor, "x-web-key": webAppKey, ...(type && { "content-type": type }) },
      body: content,
      cache: "no-store",
      signal: AbortSignal.timeout(wait),
    });
  } catch (error) {
    // While it prepares a page, Next.js stops a request with an error of its own. That one is not an outage.
    unstable_rethrow(error);
    logger.error(`${call} got no answer`, error);
    throw new ApiError("UNAVAILABLE");
  }

  if (!res.ok) throw await problemIn(res, call);
  return res;
}

async function http<T>(method: Method, path: string, body?: unknown, wait?: number): Promise<ApiResponse<T>> {
  const res = await send(method, path, body, wait);
  const json = (await res.json()) as ApiResponse<T>;
  const newCookies = res.headers.getSetCookie();
  if (newCookies.length > 0) {
    const jar = await cookies();
    for (const line of newCookies) {
      const cookie = readSetCookie(line);
      if (cookie) jar.set(cookie);
    }
  }
  return json;
}

export const httpClient = {
  get: async <T>(path: string) => (await http<T>("GET", path)).data as T,
  getPage: async <T>(path: string, { page, ...query }: { page: number; [filter: string]: string | number }): Promise<Page<T>> => {
    const { data, meta } = await http<T[]>("GET", `${path}?${new URLSearchParams({ ...query, page: String(page) })}`);
    return { items: data ?? [], page: meta?.page ?? 1, totalPage: meta?.totalPage ?? 1, total: meta?.total ?? 0 };
  },
  /** A file as it is, passed on while it still arrives */
  getFile: async (path: string) => {
    const { headers, body } = await send("GET", path);
    return { type: headers.get("content-type") ?? "application/octet-stream", body };
  },
  /** `wait` is for the few calls that need longer than usual, in milliseconds */
  post: async <T>(path: string, body?: unknown, wait?: number) => (await http<T>("POST", path, body ?? {}, wait)).data as T,
  put: async <T>(path: string, body: unknown) => (await http<T>("PUT", path, body)).data as T,
  remove: async (path: string) => {
    await http("DELETE", path);
  },
};
