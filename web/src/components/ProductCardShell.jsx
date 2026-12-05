const PLACEHOLDER_COUNT = 8;

export default function ProductCardShell() {
  const children = [];
  for (let i = 0; i < PLACEHOLDER_COUNT; i++) {
    children.push(
      <li key={i} className="card border border-amber-600 overflow-hidden">
        <div className="aspect-square bg-surface" />
        <div className="space-y-2 p-4"></div>
      </li>,
    );
  }

  return (
    <ul aria-label="Loading products" className="mt-4 grid-cols-4">
      {children}
    </ul>
  );
}
