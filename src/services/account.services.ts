import { httpClient } from "@/lib/httpClient";
import { qrCode } from "@/lib/qrCode";
import type { z } from "@/lib/zod";
import type { Account, AppSetup } from "@/types/security.types";
import type { IdInput } from "@/zod/id";
import type {
  appCodeSchema,
  changeEmailSchema,
  changePasswordSchema,
  connectGoogleSchema,
  passwordOnlySchema,
  withCodeSchema,
} from "@/zod/security.validation";

/** How the logged-in person gets in: password, email, authenticator app and devices. */
export const accountService = {
  mine: () => httpClient.get<Account>("/account"),
  changePassword: (form: z.output<typeof changePasswordSchema>) => httpClient.post<undefined>("/account/password", form),
  changeEmail: (form: z.output<typeof changeEmailSchema>) => httpClient.post<{ sent: boolean }>("/account/email", form),
  /** Where at Google this browser has to go */
  connectGoogle: (form: z.output<typeof connectGoogleSchema>) => httpClient.post<{ url: string }>("/account/google", form),
  disconnectGoogle: () => httpClient.remove("/account/google"),
  close: (form: z.output<typeof passwordOnlySchema>) => httpClient.post<undefined>("/account/close", form),
  logOutOthers: () => httpClient.remove("/account/devices"),
  logOutOne: ({ id }: IdInput) => httpClient.remove(`/account/devices/${encodeURIComponent(id)}`),
  startApp: async (form: z.output<typeof passwordOnlySchema>): Promise<AppSetup> => {
    const setup = await httpClient.post<Omit<AppSetup, "qr">>("/account/app", form);
    return { ...setup, qr: qrCode(setup.url) };
  },
  confirmApp: (form: z.output<typeof appCodeSchema>) => httpClient.post<undefined>("/account/app/confirm", form),
  turnOffApp: (form: z.output<typeof withCodeSchema>) => httpClient.post<undefined>("/account/app/off", form),
  newBackupCodes: (form: z.output<typeof withCodeSchema>) => httpClient.post<string[]>("/account/app/backup-codes", form),
};
