import "server-only";
import { notFound } from "next/navigation";
import { ApiError } from "@/lib/httpClient";

/** Shows the "not found" page when the API has no such record for this customer. */
export async function orNotFound<T>(answer: Promise<T>) {
  try {
    return await answer;
  } catch (error) {
    if (error instanceof ApiError && error.code === "NOT_FOUND") notFound();
    throw error;
  }
}
