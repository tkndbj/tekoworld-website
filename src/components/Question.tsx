/** One question and its answer: a native disclosure, so it needs no script and works by keyboard. */
export function Question({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <details className="faq not-prose">
      <summary className="heading">
        {q}
        <Plus />
      </summary>
      <div className="prose-legal max-w-[42rem] pb-6">{children}</div>
    </details>
  );
}

function Plus() {
  return (
    <svg className="plus" width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <path d="M11 3v16M3 11h16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
