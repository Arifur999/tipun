import { httpClient } from "@/lib/httpClient";
import type { z } from "@/lib/zod";
import type { Kyc } from "@/types/kyc.types";
import type { identitySchema, kycFileSchema, kycStepSchema, papersSchema } from "@/zod/kyc.validation";

export const kycService = {
  mine: () => httpClient.get<Kyc>("/kyc"),
  saveFile: async ({ step, kind, file }: z.output<typeof kycFileSchema>) => {
    await httpClient.put(`/kyc/${step}/files/${kind}`, file);
  },
  submitIdentity: async (form: z.output<typeof identitySchema>) => {
    await httpClient.post("/kyc/IDENTITY", form);
  },
  submitPapers: async (form: z.output<typeof papersSchema>) => {
    await httpClient.post("/kyc/PAPERS", form);
  },
  takeBack: async ({ step }: z.output<typeof kycStepSchema>) => {
    await httpClient.post(`/kyc/${step}/back`);
  },
};
