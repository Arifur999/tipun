import type { Metadata } from "next";
import { AuthFrame } from "@/components/modules/Auth/AuthFrame";
import { ResetPassword } from "@/components/modules/Auth/ResetPassword";
import { authCopy } from "@/copy/auth";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(authCopy);
  return { title: t.reset.pageTitle, robots: { index: false }, referrer: "no-referrer" };
}

export default async function ResetPasswordPage() {
  const { lang, t } = await getCopy(authCopy);
  return (
    <AuthFrame photo="/images/box.webp" photoAlt={t.login.photoAlt} line={t.login.line}>
      <ResetPassword lang={lang} t={t} errors={errorsCopy[lang]} />
    </AuthFrame>
  );
}
