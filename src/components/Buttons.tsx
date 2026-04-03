export default function Buttons({ onInfo, onExtra }) {
  return (
    <div className="mt-6 space-x-4">
      <button
        onClick={onInfo}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Show Details
      </button>

      <button
        onClick={onExtra}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Show More Info
      </button>
    </div>
  );
}