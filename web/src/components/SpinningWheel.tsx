export default function SpinningWheel() {
  return (
    <svg viewBox="0 0 200 200" className="w-full">
      <circle cx="100" cy="100" r="100" className="fill-ink"></circle>
      <circle
        cx="100"
        cy="100"
        r="86"
        className="stroke-ink-light"
        strokeWidth="8"
        strokeDasharray="6 6"
        fill="none"
      ></circle>
      <circle cx="100" cy="100" r="25" className="fill-brand"></circle>
    </svg>
  );
}
