import { CodeText } from "@/components/shared/CodeText";
import { docsCopy } from "@/copy/docs";
import { getCopy } from "@/lib/copy";

export async function ErrorTable() {
  const { t: copy } = await getCopy(docsCopy);
  const t = copy.errors;
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={copy.menu.errors}>
      <table className="tbl min-w-[560px] text-base">
        <thead>
          <tr>
            <th scope="col" className="w-[14%]">
              {t.code}
            </th>
            <th scope="col" className="w-[34%]">
              {t.meaning}
            </th>
            <th scope="col">{t.fix}</th>
          </tr>
        </thead>
        <tbody>
          {t.rows.map((row) => (
            <tr key={row.code}>
              <th scope="row">{row.code}</th>
              <td>
                <CodeText>{row.meaning}</CodeText>
              </td>
              <td>
                <CodeText>{row.fix}</CodeText>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
