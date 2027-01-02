import type { Metadata } from "next";
import { AuthFrame } from "@/components/modules/Auth/AuthFrame";
import { LoginFlow } from "@/components/modules/Auth/LoginFlow";
import { authCopy } from "@/copy/auth";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { getEnv } from "@/lib/env";
import { pageMeta } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(authCopy);
  return pageMeta(lang, "/login", t.login.pageTitle, t.login.pageText);
}

export default async function LoginPage() {
  const { lang, t } = await getCopy(authCopy);
  return (
    <AuthFrame photo="/images/box.webp" photoAlt={t.login.photoAlt} line={t.login.line}>
      <LoginFlow lang={lang} t={t} errors={errorsCopy[lang]} withGoogle={getEnv().googleLogin} />
    </AuthFrame>
  );
}
