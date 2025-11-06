export default function ParticipantList({ participants, onDelete }) {
  if (participants.length === 0)
    return <p className="text-gray-500">No participants yet.</p>;

  return (
    <ul className="space-y-2">
      {participants.map((p) => (
        <li
          key={p.id}
          className="flex justify-between items-center bg-gray-100 p-2 rounded"
        >
          <span>
            {p.name}
            {p.family.startsWith("solo-") ? "" : ` — ${p.family}`}
          </span>
          <button
            onClick={() => onDelete(p.id)}
            className="text-red-500 hover:underline"
          >
            remove
          </button>
        </li>
      ))}
    </ul>
  );
}
