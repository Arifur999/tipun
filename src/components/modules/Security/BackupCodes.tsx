import { CopyBox } from "@/components/shared/CopyBox";
import type { SecurityCopy } from "@/copy/security";

/** The ten codes for a lost phone, shown this one time. */
export function BackupCodes({ t, codes }: { t: SecurityCopy; codes: string[] }) {
  return (
    <div className="stack gap-3">
      <p>
        <strong>{t.codes.strong}</strong> {t.codes.text}
      </p>
      <CopyBox label={t.codes.label} value={codes.join("\n")} t={t}>
        <ol
          aria-label={t.codes.label}
          className="grid min-w-0 flex-[1_1_260px] grid-cols-2 gap-x-6 gap-y-1 rounded-[14px] border border-line bg-white px-4 py-3 font-mono text-[15px]"
        >
          {codes.map((code) => (
            <li key={code}>{code}</li>
          ))}
        </ol>
      </CopyBox>
    </div>
  );
}
