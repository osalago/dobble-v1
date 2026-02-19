/**
 * Fisher-Yates shuffle — returns a new shuffled array.
 * @param {any[]} arr
 * @returns {any[]}
 */
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Finds the single common element between two cards.
 * In a valid Dobble deck there is always exactly one.
 * @param {number[]} cardA
 * @param {number[]} cardB
 * @returns {number|null}
 */
export function findCommon(cardA, cardB) {
  for (const s of cardA) {
    if (cardB.includes(s)) return s;
  }
  return null;
}
