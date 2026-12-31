import type { ErrorCode } from "@/copy/errors";

/** The envelope every Tipun API answer comes in. */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  /** Only on lists */
  meta?: { page: number; totalPage: number; total: number };
  code?: string;
  errorSource?: { path: string; message: string }[];
  requestId?: string;
}

/** One page of a list. */
export interface Page<T> {
  items: T[];
  page: number;
  totalPage: number;
  /** On all pages together */
  total: number;
}

/** What went wrong, for the page to put into words. */
export interface Failure {
  success: false;
  code: ErrorCode;
  /** Seconds until another try makes sense */
  retryAfter?: number;
  /** The form fields that need another look */
  fields?: string[];
}

/** What a server action hands back to a component. Actions never throw. */
export type ActionResult<T = undefined> = { success: true; data: T } | Failure;
