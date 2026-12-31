import type { Metadata } from "next";
import { AuthFrame } from "@/components/modules/Auth/AuthFrame";
import { SignupFlow } from "@/components/modules/Auth/SignupFlow";
import { authCopy } from "@/copy/auth";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { pageAddresses } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(authCopy);
  return { title: t.signup.pageTitle, description: t.signup.pageText, alternates: pageAddresses(lang, "/signup") };
}

export default async function SignupPage() {
  const { lang, t } = await getCopy(authCopy);
  return (
    <AuthFrame photo="/images/shop.webp" photoAlt={t.signup.photoAlt} photoView="object-[72%_50%]" line={t.signup.line}>
      <SignupFlow lang={lang} t={t} errors={errorsCopy[lang]} />
    </AuthFrame>
  );
}
