import type { Metadata } from "next";
import { DocsSection } from "@/components/modules/Docs/DocsSection";
import { ErrorTable } from "@/components/modules/Docs/ErrorTable";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { CodeText } from "@/components/shared/CodeText";
import { docsCopy } from "@/copy/docs";
import { docsSamples } from "@/data/codeSamples";
import { getCopy } from "@/lib/copy";
import { pageAddresses } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(docsCopy);
  return { title: t.pageTitle, description: t.description, alternates: pageAddresses(lang, "/docs") };
}

export default async function DocsPage() {
  const { lang, t } = await getCopy(docsCopy);
  const samples = docsSamples(lang);
  return (
    <div className="wrap row items-start gap-6 pb-24 text-[17px]">
      <nav aria-label={t.onThisPage} className="card stack flex-[1_1_220px] gap-0.5 p-4 lg:sticky lg:top-6">
        {Object.entries(t.menu).map(([id, label]) => (
          <a key={id} className="nav-item" href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <div className="stack min-w-0 flex-[999_1_560px] gap-5">
        <section id="start" className="card stack gap-4 md:p-8">
          <h1 className="d2">{t.pageTitle}</h1>
          <p>
            <CodeText>{t.start.text}</CodeText>
          </p>
          <p className="well text-text-2">
            <strong className="font-semibold">{t.start.warningTitle}</strong> {t.start.warning}
          </p>
        </section>
        <DocsSection id="sms" title={t.menu.sms} endpoints={["POST /v1/sms"]}>
          <CodeBlock code={samples.sms} />
          <h3 className="text-[17px] font-semibold">{t.sms.reply}</h3>
          <CodeBlock code={samples.smsReply} />
          <p className="text-muted">
            <CodeText>{t.sms.repeat}</CodeText>
          </p>
        </DocsSection>
        <DocsSection id="otp" title={t.menu.otp} endpoints={["POST /v1/otp", "POST /v1/otp/verify"]}>
          <p>{t.otp}</p>
          <CodeBlock code={samples.otp} />
        </DocsSection>
        <DocsSection id="call" title={t.menu.call} endpoints={["POST /v1/calls"]}>
          <p>
            <CodeText>{t.call}</CodeText>
          </p>
          <CodeBlock code={samples.call} />
        </DocsSection>
        <DocsSection id="webhook" title={t.menu.webhook}>
          <p>
            <CodeText>{t.webhook}</CodeText>
          </p>
          <CodeBlock code={samples.webhook} />
        </DocsSection>
        <DocsSection id="errors" title={t.menu.errors}>
          <ErrorTable />
        </DocsSection>
      </div>
    </div>
  );
}
