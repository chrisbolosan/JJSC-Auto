export default function SpinningWheel() {
  return (
    <svg viewBox="0 0 200 200" className="w-full">
      <circle cx="100" cy="100" r="100" className="fill-gray"></circle>
      <circle cx="100" cy="100" r="25" className="fill-white"></circle>
    </svg>
  );
}
