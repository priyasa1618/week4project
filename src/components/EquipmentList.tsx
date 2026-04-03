export default function EquipmentList({ items }) {
  return (
    <ul className="mb-6 space-y-2">
      {items.map(item => (
        <li key={item.id} className="border-b pb-1 flex justify-between">
          <span>{item.name}</span>
          <span className="text-gray-500">{item.weight} g</span>
        </li>
      ))}
    </ul>
  );
}