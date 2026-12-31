/** Where to send a bank transfer, and the code to write on it. */
export const BankDetails = ({ account, label, code }: { account: string; label: string; code: string }) => (
  <section className="card ink on-dark stack gap-3 md:p-7">
    <p className="text-lg font-medium whitespace-pre-line">{account}</p>
    <p className="border-t border-line-ink pt-3">
      <span className="text-on-ink">{label}</span>
      <br />
      <strong className="font-mono text-3xl tracking-wider">{code}</strong>
    </p>
  </section>
);
