import type { NextRequest } from "next/server";
import { ApiError } from "@/lib/httpClient";
import { logger } from "@/lib/logger";
import { paperHeaders } from "@/lib/paperHeaders";
import { adminService } from "@/services/admin.services";
import { paperSchema } from "@/zod/admin.validation";

const refuse = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });

/** A paper of a customer, for a Super Admin only. The API checks who asks, writes it in the log and only then sends the file, which we keep nowhere. */
export async function GET(request: NextRequest, { params }: RouteContext<"/[lang]/admin/kyc/[id]/papers/[kind]">) {
  // A link on another site must not open papers, not even in the browser of a Super Admin
  if (request.headers.get("sec-fetch-site") === "cross-site") return refuse(403);
  const paper = paperSchema.safeParse(await params);
  if (!paper.success) return refuse(404);
  try {
    const { type, body } = await adminService.paper(paper.data);
    return new Response(body, { headers: paperHeaders(type, paper.data.kind) });
  } catch (error) {
    if (error instanceof ApiError) return refuse(error.code === "TOO_MANY_TRIES" ? 429 : 404);
    logger.error("A paper could not be passed on", error);
    return refuse(502);
  }
}
