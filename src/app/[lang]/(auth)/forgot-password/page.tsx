import type { Metadata } from "next";
import { AuthFrame } from "@/components/modules/Auth/AuthFrame";
import { ForgotPassword } from "@/components/modules/Auth/ForgotPassword";
import { authCopy } from "@/copy/auth";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(authCopy);
  return { title: t.forgot.pageTitle, robots: { index: false } };
}

export default async function ForgotPasswordPage() {
  const { lang, t } = await getCopy(authCopy);
  return (
    <AuthFrame photo="/images/box.webp" photoAlt={t.login.photoAlt} line={t.login.line}>
      <ForgotPassword lang={lang} t={t} errors={errorsCopy[lang]} />
    </AuthFrame>
  );
}
