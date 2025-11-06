export default function AssignedList({ assigned }) {
  if (!assigned || assigned.length === 0) return null;

  return (
    <div className="mt-6">
      <h2 className="font-bold mb-2 text-lg text-center">
        🎁 Secret Santa Pairs
      </h2>
      <ul className="space-y-1">
        {assigned.map((a, i) => (
          <li key={i} className="p-2 bg-gray-50 rounded text-center">
            <span className="font-medium">{a.giver}</span> →{" "}
            <span className="font-semibold">{a.receiver}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
