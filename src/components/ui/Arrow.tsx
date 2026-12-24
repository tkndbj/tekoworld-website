/** The arrow at the end of a button; it steps forward when the button is pointed at. */
export function Arrow() {
  return (
    <svg className="arrow" width="20" height="20" viewBox="0 0 20 20" aria-hidden>
      <path
        d="M2.5 10h14M11 4.500l5.5 5.5-5.5 5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
