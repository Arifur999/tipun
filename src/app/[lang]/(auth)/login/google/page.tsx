import type { Metadata } from "next";
import { AuthFrame } from "@/components/modules/Auth/AuthFrame";
import { GoogleReturn } from "@/components/modules/Auth/GoogleReturn";
import { authCopy } from "@/copy/auth";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(authCopy);
  return { title: t.google.pageTitle, robots: { index: false }, referrer: "no-referrer" };
}

/** Where Google sends people back to. This address also stands in the Google console, letter for letter. */
export default async function GoogleReturnPage() {
  const { lang, t } = await getCopy(authCopy);
  return (
    <AuthFrame photo="/images/box.webp" photoAlt={t.login.photoAlt} line={t.login.line}>
      <GoogleReturn lang={lang} t={t} errors={errorsCopy[lang]} />
    </AuthFrame>
  );
}
