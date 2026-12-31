import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";

export async function PanelLoading() {
  const { t } = await getCopy(panelCopy);
  return (
    <p role="status" className="text-muted">
      {t.loading}
    </p>
  );
}
