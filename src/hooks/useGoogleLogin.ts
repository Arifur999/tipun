import { startGoogleAction } from "@/app/[lang]/(auth)/_action";
import { useSubmit } from "@/hooks/useSubmit";
import type { Lang } from "@/lib/i18n";
import { visit } from "@/lib/leaveTo";

/** Off to Google, where people pick their account. Whoever came back from there before is forgotten. */
export function useGoogleLogin(lang: Lang) {
  const { pending, failure, submit } = useSubmit();
  const go = () =>
    submit(
      () => startGoogleAction({ language: lang }),
      ({ url }) => visit(url),
    );
  return { pending, failure, go };
}
