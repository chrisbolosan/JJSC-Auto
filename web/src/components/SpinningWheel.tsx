const spokes = [0, 70, 140, 210, 280];

export default function SpinningWheel() {
  return (
    <svg viewBox="0 0 200 200" className="w-full">
      <circle cx="100" cy="100" r="96" className="fill-ink"></circle>
      <circle
        cx="100"
        cy="100"
        r="86"
        className="stroke-ink-light"
        strokeWidth="8"
        strokeDasharray="6 6"
        fill="none"
      ></circle>
      <circle cx="100" cy="100" r="64" className="fill-metal"></circle>
      <circle cx="100" cy="100" r="56" className="fill-ink-light"></circle>
      {spokes.map((s) => (
        <rect
          key={s}
          x="94"
          y="46"
          width="12"
          height="54"
          rx="5"
          transform={`rotate(${s} 100 100)`}
          className="fill-line"
        />
      ))}
      <circle cx="100" cy="100" r="25" className="fill-brand"></circle>
    </svg>
  );
}
