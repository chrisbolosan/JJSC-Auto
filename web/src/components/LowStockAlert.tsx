type LowStockItem = {
  number: number;
  description: string;
  quantity: number;
};

type LowStockAlertProps = {
  items: LowStockItem[];
};

export default function LowStockAlert({ items }: LowStockAlertProps) {
  // console.log('low stock items :', items.length, items);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 border border-red-800 p-4 max-h-40 overflow-auto">
      <p className="font-bold">{items.length} parts are low on stock</p>

      <ul className="mt-2 text-sm">
        {items.map((item) => (
          <li key={item.number}>
            #{item.number} {item.description} - {item.quantity} left
          </li>
        ))}
      </ul>
    </div>
  );
}
