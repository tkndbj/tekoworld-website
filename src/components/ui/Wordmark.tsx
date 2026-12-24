/**
 * The Tekoworld mark: two lines, one per game, that come in from either side and turn down
 * together. Side by side they make the T. Flat, so it reads at favicon size (src/app/icon.svg
 * is the same drawing).
 */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none" strokeWidth="9">
      <path d="M3 11.5h9.5a7 7 0 0 1 7 7V46" stroke="var(--gem, #0b5cff)" />
      <path d="M45 11.5h-9.5a7 7 0 0 0-7 7V46" stroke="var(--bash, #e8106a)" />
    </svg>
  );
}

/** The studio's lettering, the same letters both games open with. Drawn in the text colour. */
export function Letters({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1800 161" className={className} aria-hidden fill="currentColor" fillRule="evenodd">
      <path d="M0 0H160V35H97.5V161H62.5V35H0ZM193 0H341V35H228V63H319V98H228V126H341V161H193ZM379 0H414V63.5H445L498 0H534V12.5L477 80.5 534 148.5V161H498L445 98H414V161H379ZM604 0H700A32 32 0 0 1 732 32V129A32 32 0 0 1 700 161H604A32 32 0 0 1 572 129V32A32 32 0 0 1 604 0ZM607 35V126H697V35ZM768 0H804.5L840 96 874.5 0H906L942 95 976.5 0H1013L954.5 161H928L890.5 58 852.5 161H826.5ZM1083 0H1179A32 32 0 0 1 1211 32V129A32 32 0 0 1 1179 161H1083A32 32 0 0 1 1051 129V32A32 32 0 0 1 1083 0ZM1085 35V126H1176V35ZM1251 0H1379A32 32 0 0 1 1411 32V76A32 32 0 0 1 1379 108H1376.500L1411 149V161H1375L1330.5 108H1285.500V161H1251ZM1285.5 35V73.500H1376V35ZM1450 0H1485V126H1610.500V161H1450ZM1640 0H1768A32 32 0 0 1 1800 32V129A32 32 0 0 1 1768 161H1640ZM1674.5 35V126H1765V35Z" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark className="h-8 w-8" />
      <Letters className="h-[0.86rem] w-auto" />
    </span>
  );
}
