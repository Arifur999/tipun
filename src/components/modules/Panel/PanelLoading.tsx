import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";

export default async function DashboardLoading() {
  const { t } = await getCopy(panelCopy);
  return (
    <p role="status" className="text-muted">
      {t.loading}
    </p>
  );
}
