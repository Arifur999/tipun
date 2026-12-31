/** A code sample that scrolls sideways on its own, also with the keyboard. */
export function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="code" tabIndex={0}>
      {code}
    </pre>
  );
}
