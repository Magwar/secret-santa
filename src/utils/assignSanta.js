const familyKey = (p) => p.family.trim().toLowerCase();

export function assignSanta(participants) {
  const givers = [...participants];
  const receivers = [...participants];
  const result = [];

  for (let giver of givers) {
    const possible = receivers.filter(
      (r) => familyKey(r) !== familyKey(giver) && r.id !== giver.id
    );

    if (possible.length === 0) return null; // failed, need to retry

    const chosen = possible[Math.floor(Math.random() * possible.length)];
    result.push({ giver: giver.name, receiver: chosen.name });
    receivers.splice(receivers.indexOf(chosen), 1);
  }

  return result;
}
