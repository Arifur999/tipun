import type { Metadata } from "next";
import { AuthFrame } from "@/components/modules/Auth/AuthFrame";
import { JoinTeam } from "@/components/modules/Auth/JoinTeam";
import { authCopy } from "@/copy/auth";
import { errorsCopy } from "@/copy/errors";
import { teamCopy } from "@/copy/team";
import { getCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(teamCopy);
  return { title: t.join.pageTitle, robots: { index: false }, referrer: "no-referrer" };
}

/** The page behind the link in the SMS for someone who was invited to a team. */
export default async function JoinPage() {
  const { lang, t } = await getCopy(authCopy);
  return (
    <AuthFrame photo="/images/box.webp" photoAlt={t.login.photoAlt} line={t.login.line}>
      <JoinTeam lang={lang} t={teamCopy[lang].join} auth={t} errors={errorsCopy[lang]} />
    </AuthFrame>
  );
}
