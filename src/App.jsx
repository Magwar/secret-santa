import AddParticipantForm from "./components/AddParticipantForm";
import ParticipantList from "./components/ParticipantList";
import AssignButton from "./components/AssignButton";
import AssignedList from "./components/AssignedList";
import { useLocalStorage } from "./hooks/useLocalStorage";

export default function App() {
  const [participants, setParticipants] = useLocalStorage("participants", []);
  const [assigned, setAssigned] = useLocalStorage("assigned", []);

  const addParticipant = (p) => {
    setParticipants([...participants, p]);
    setAssigned([]); // reset assignments when list changes
  };
  const deleteParticipant = (id) => {
    setParticipants(participants.filter((p) => p.id !== id));
    setAssigned([]); // reset assignments when list changes
  };
  const handleAssign = (result) => setAssigned(result);

  return (
    <div className="max-w-md mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center text-rose-600">
        🎄 Family Secret Santa 🎅
      </h1>

      <AddParticipantForm onAdd={addParticipant} />
      <ParticipantList
        participants={participants}
        onDelete={deleteParticipant}
      />
      <AssignButton participants={participants} onAssign={handleAssign} />
      <AssignedList assigned={assigned} />
    </div>
  );
}
