import type { AuthCopy } from "@/copy/auth";
import { localHref, type Lang } from "@/lib/i18n";

type SignupCopy = Pick<AuthCopy["signup"], "agree" | "policies">;

const isPolicy = (name: string, policies: SignupCopy["policies"]): name is keyof SignupCopy["policies"] => name in policies;

/** What someone agrees to at sign up. The pages open in a new tab, so nothing typed in the form is lost. */
export function AgreeText({ lang, t: { agree, policies } }: { lang: Lang; t: SignupCopy }) {
  return (
    <span>
      {agree.split(/[{}]/).map((part) =>
        isPolicy(part, policies) ? (
          <a key={part} href={localHref(lang, `/${part}`)} target="_blank" className="underline underline-offset-3">
            {policies[part]}
          </a>
        ) : (
          part
        ),
      )}
    </span>
  );
}
