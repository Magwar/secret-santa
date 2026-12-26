const familyKey = (p) => p.family.trim().toLowerCase();

function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Randomised bipartite matching: when a giver has no free receiver, earlier
// picks are moved to make room. Returns null only if no valid assignment exists.
export function assignSanta(participants) {
  const giverOf = new Map(); // receiver -> giver
  const options = new Map(
    participants.map((giver) => [
      giver,
      shuffle(
        participants.filter(
          (r) => r.id !== giver.id && familyKey(r) !== familyKey(giver)
        )
      ),
    ])
  );

  const findReceiver = (giver, tried) => {
    const free = options.get(giver).find((r) => !giverOf.has(r));
    if (free) {
      giverOf.set(free, giver);
      return true;
    }
    for (const receiver of options.get(giver)) {
      if (tried.has(receiver)) continue;
      tried.add(receiver);
      if (findReceiver(giverOf.get(receiver), tried)) {
        giverOf.set(receiver, giver);
        return true;
      }
    }
    return false;
  };

  for (const giver of shuffle(participants)) {
    if (!findReceiver(giver, new Set())) return null;
  }

  const receiverOf = new Map([...giverOf].map(([r, g]) => [g, r]));
  return participants.map((giver) => ({
    giver: giver.name,
    receiver: receiverOf.get(giver).name,
  }));
}
