export default function Summary({ totalWeight }) {
  return (
    <p className="text-xl font-black text-blue-600 mb-4">
      Backpack weight: {totalWeight} g
    </p>
  );
}