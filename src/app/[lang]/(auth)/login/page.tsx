import type { Metadata } from "next";
import { AuthFrame } from "@/components/modules/Auth/AuthFrame";
import { LoginFlow } from "@/components/modules/Auth/LoginFlow";
import { authCopy } from "@/copy/auth";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { pageAddresses } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(authCopy);
  return { title: t.login.pageTitle, description: t.login.pageText, alternates: pageAddresses(lang, "/login") };
}

export default async function LoginPage() {
  const { lang, t } = await getCopy(authCopy);
  return (
    <AuthFrame photo="/images/box.webp" photoAlt={t.login.photoAlt} line={t.login.line}>
      <LoginFlow lang={lang} t={t} errors={errorsCopy[lang]} />
    </AuthFrame>
  );
}
