import { httpClient } from "@/lib/httpClient";
import type { Overview } from "@/types/overview.types";

export const overviewService = {
  mine: () => httpClient.get<Overview>("/overview"),
};
