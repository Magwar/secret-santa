import { assignSanta } from "../utils/assignSanta";

export default function AssignButton({ participants, onAssign }) {
  const handleClick = () => {
    if (participants.length < 2) {
      alert("Need at least 2 participants!");
      return;
    }

    let result = null;
    for (let i = 0; i < 5; i++) {
      result = assignSanta(participants);
      if (result) break;
    }

    if (!result)
      alert("Couldn't assign without family overlaps, try adding more people.");
    else onAssign(result);
  };

  return (
    <button
      onClick={handleClick}
      className="bg-green-500 text-white px-4 py-2 rounded mt-4 hover:bg-green-600"
    >
      Assign Secret Santas 🎄
    </button>
  );
}
