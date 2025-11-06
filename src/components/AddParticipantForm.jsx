import { useState } from "react";

export default function AddParticipantForm({ onAdd }) {
  const [name, setName] = useState("");
  const [family, setFamily] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Auto-assign a unique family tag if empty
    const familyTag = family.trim() || `solo-${Date.now()}`;

    onAdd({ id: Date.now(), name: name.trim(), family: familyTag });
    setName("");
    setFamily("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        className="border p-2 rounded w-1/2"
      />
      <input
        value={family}
        onChange={(e) => setFamily(e.target.value)}
        placeholder="Family (optional)"
        className="border p-2 rounded w-1/2"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
      >
        Add
      </button>
    </form>
  );
}
