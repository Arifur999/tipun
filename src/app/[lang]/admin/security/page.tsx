import type { Metadata } from "next";
import { DevicesCard } from "@/components/modules/Security/DevicesCard";
import { LoginCard } from "@/components/modules/Security/LoginCard";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { requireAdminLogin } from "@/lib/session";
import { accountService } from "@/services/account.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.security };
}

/** How the Super Admin gets in. Until the authenticator app is on, this is the only page there is. */
export default async function AdminSecurityPage() {
  const me = await requireAdminLogin();
  const [{ t }, account] = await Promise.all([getCopy(adminCopy), accountService.mine()]);
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.menu.security}</h1>
        <p className="text-muted">{t.security.text}</p>
      </div>
      {!me.appOn && (
        <section className="card ink on-dark stack gap-1.5 md:p-7">
          <h2 className="t2">{t.security.needed}</h2>
          <p className="text-on-ink">{t.security.neededText}</p>
        </section>
      )}
      <div className="row items-start gap-5">
        <LoginCard me={me} account={account} />
      </div>
      <DevicesCard account={account} />
    </div>
  );
}
