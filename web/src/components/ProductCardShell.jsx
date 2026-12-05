const PLACEHOLDER_COUNT = 8;

export default function ProductCardShell() {
  const children = [];
  for (let i = 0; i < PLACEHOLDER_COUNT; i++) {
    children.push(
      <li key={i} className="card border animate-pulse overflow-hidden">
        <div className="aspect-square bg-surface" />
        <div className="space-y-2 p-4">
          <div className="h-4 w-3/4 rounded bg-surface" />
          <div className="h-3 w-1/3 rounded bg-surface" />
          <div className="h-5 w-1/4 rounded bg-surface" />
        </div>
      </li>,
    );
  }

  return (
    <ul aria-label="Loading products" className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {children}
    </ul>
  );
}
