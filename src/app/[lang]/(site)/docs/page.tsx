import type { Metadata } from "next";
import { DocsSection } from "@/components/modules/Docs/DocsSection";
import { ErrorTable } from "@/components/modules/Docs/ErrorTable";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { CodeText } from "@/components/shared/CodeText";
import { docsCopy } from "@/copy/docs";
import { docsSamples } from "@/data/codeSamples";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(docsCopy);
  return pageMeta(lang, "/docs", t.pageTitle, t.description);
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
        <DocsSection id="sms" title={t.menu.sms} endpoints={["POST /v1/sms", "GET /v1/sms/{id}"]}>
          <CodeBlock code={samples.sms} />
          <h3 className="text-[17px] font-semibold">{t.sms.reply}</h3>
          <CodeBlock code={samples.smsReply} />
          <p className="text-muted">
            <CodeText>{t.sms.repeat}</CodeText>
          </p>
          <p>
            <CodeText>{t.sms.status}</CodeText>
          </p>
          <CodeBlock code={samples.smsGet} />
          <p className="text-muted">
            <CodeText>{t.sms.test}</CodeText>
          </p>
          <p>
            <CodeText>{t.sms.sender}</CodeText>
          </p>
          <p className="well text-text-2">{t.sms.offers}</p>
        </DocsSection>
        <DocsSection id="otp" title={t.menu.otp} endpoints={["POST /v1/otp", "POST /v1/otp/verify"]}>
          <p>
            <CodeText>{t.otp.text}</CodeText>
          </p>
          <CodeBlock code={samples.otp} />
          <CodeBlock code={samples.otpReply} />
          <h3 className="text-[17px] font-semibold">{t.otp.check}</h3>
          <CodeBlock code={samples.verify} />
          <CodeBlock code={samples.verifyReply} />
          <p>
            <CodeText>{t.otp.reasons}</CodeText>
          </p>
          <p className="text-muted">{t.otp.rules}</p>
        </DocsSection>
        <DocsSection id="balance" title={t.menu.balance} endpoints={["GET /v1/balance"]}>
          <p>{t.balance}</p>
          <CodeBlock code={samples.balance} />
        </DocsSection>
        <DocsSection id="call" title={t.menu.call} endpoints={["POST /v1/calls", "GET /v1/calls/{id}"]}>
          <p>
            <CodeText>{t.call.text}</CodeText>
          </p>
          <CodeBlock code={samples.call} />
          <CodeBlock code={samples.callReply} />
          <p>
            <CodeText>{t.call.status}</CodeText>
          </p>
          <CodeBlock code={samples.callGet} />
          <p>
            <CodeText>{t.call.ended}</CodeText>
          </p>
          <CodeBlock code={samples.callEnded} />
          <p className="text-muted">
            <CodeText>{t.call.test}</CodeText>
          </p>
          <p className="well text-text-2">{t.call.rules}</p>
        </DocsSection>
        <DocsSection id="webhook" title={t.menu.webhook}>
          <p>
            <CodeText>{t.webhook.text}</CodeText>
          </p>
          <CodeBlock code={samples.webhook} />
          <dl className="stack gap-3">
            {t.webhook.events.map((event) => (
              <div key={event.name} className="row items-baseline gap-x-4 gap-y-1">
                <dt className="flex-[0_0_110px]">
                  <code>{event.name}</code>
                </dt>
                <dd className="min-w-0 flex-[1_1_260px]">
                  <CodeText>{event.meaning}</CodeText>
                </dd>
              </div>
            ))}
          </dl>
          <h3 className="text-[17px] font-semibold">{t.webhook.check}</h3>
          <p>
            <CodeText>{t.webhook.checkText}</CodeText>
          </p>
          <CodeBlock code={samples.checkSignature} />
          <p className="text-muted">
            <CodeText>{t.webhook.again}</CodeText>
          </p>
        </DocsSection>
        <DocsSection id="errors" title={t.menu.errors}>
          <p>
            <CodeText>{t.errors.sample}</CodeText>
          </p>
          <CodeBlock code={samples.error} />
          <ErrorTable />
        </DocsSection>
      </div>
    </div>
  );
}
