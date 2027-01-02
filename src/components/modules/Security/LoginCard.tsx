import { errorsCopy } from "@/copy/errors";
import { securityCopy } from "@/copy/security";
import { getCopy } from "@/lib/copy";
import { getEnv } from "@/lib/env";
import type { Me } from "@/types/auth.types";
import type { Account } from "@/types/security.types";
import { AppRow } from "./AppRow";
import { BackupRow } from "./BackupRow";
import { EmailRow } from "./EmailRow";
import { GoogleRow } from "./GoogleRow";
import { PasswordRow } from "./PasswordRow";

export async function LoginCard({ me, account }: { me: Me; account: Account }) {
  const { lang, t: copy } = await getCopy(securityCopy);
  const t = me.role === "SUPER_ADMIN" ? { ...copy, login: { ...copy.login, ...copy.adminLogin } } : copy;
  // A Super Admin logs in with a password and the app, and nothing else. Someone who connected it can always take it away.
  const showGoogle = me.role !== "SUPER_ADMIN" && (getEnv().googleLogin || account.googleEmail);
  const words = { lang, t, errors: errorsCopy[lang] };
  return (
    <section className="card stack min-w-0 flex-[7_1_420px] gap-4 md:p-7">
      <h2 className="t2">{t.login.title}</h2>
      <ul>
        <AppRow {...words} isOn={account.app.on} phone={me.phone} />
        {account.app.on && <BackupRow {...words} left={account.app.backupCodes} />}
        <PasswordRow {...words} changedAt={account.passwordChangedAt} phone={me.phone} />
        {showGoogle && <GoogleRow {...words} email={account.googleEmail} />}
        <EmailRow {...words} me={{ email: me.email, emailVerified: me.emailVerified, newEmail: me.newEmail }} />
      </ul>
    </section>
  );
}
