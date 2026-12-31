import type { Metadata } from "next";
import { AuthFrame } from "@/components/modules/Auth/AuthFrame";
import { ConfirmEmail } from "@/components/modules/Auth/ConfirmEmail";
import { authCopy } from "@/copy/auth";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(authCopy);
  return { title: t.confirm.pageTitle, robots: { index: false }, referrer: "no-referrer" };
}

export default async function ConfirmEmailPage() {
  const { lang, t } = await getCopy(authCopy);
  return (
    <AuthFrame photo="/images/box.webp" photoAlt={t.login.photoAlt} line={t.login.line}>
      <ConfirmEmail lang={lang} t={t} errors={errorsCopy[lang]} />
    </AuthFrame>
  );
}
