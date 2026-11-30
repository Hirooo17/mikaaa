const drawings = {
  chart: (
    <>
      <path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15" />
    </>
  ),
  book: (
    <>
      <path d="M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2zm9 2v15" />
    </>
  ),
  anchor: (
    <>
      <circle cx="12" cy="4" r="2" />
      <path d="M12 6v15M7 9h10M3 13q1 7 9 8 8-1 9-8m-21 3 3-3 3 3m12 0 3-3 3 3" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m16 7-2 7-6 3 2-7z" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
    </>
  ),
}
export function Icon({ name }: { name: keyof typeof drawings }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[name]}
    </svg>
  )
}
