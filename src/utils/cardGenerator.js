/**
 * Generates Dobble cards using a finite projective plane of order n.
 *
 * For a prime n, this produces:
 *   - n² + n + 1 cards (lines)
 *   - n² + n + 1 symbols (points)
 *   - n + 1 symbols per card
 *   - Every pair of cards shares exactly one symbol
 *
 * Construction:
 *   1. Lines y = mx + b (mod n) for each slope m and intercept b
 *   2. Vertical lines x = c
 *   3. The line at infinity (all points at infinity)
 *
 * @param {number} n - Order of the projective plane (must be prime)
 * @returns {{ cards: number[][], totalSymbols: number, symbolsPerCard: number }}
 */
export function generateCards(n) {
  const totalSymbols = n * n + n + 1;
  const symbolsPerCard = n + 1;
  const cards = [];

  // Lines: y = mx + b (mod n) for each slope m and intercept b
  for (let m = 0; m < n; m++) {
    for (let b = 0; b < n; b++) {
      const card = [];
      for (let x = 0; x < n; x++) {
        const y = (m * x + b) % n;
        card.push(x * n + y); // grid point index
      }
      card.push(n * n + m); // point at infinity for slope m
      cards.push(card);
    }
  }

  // Vertical lines: x = c
  for (let c = 0; c < n; c++) {
    const card = [];
    for (let y = 0; y < n; y++) {
      card.push(c * n + y);
    }
    card.push(n * n + n); // point at infinity (∞)
    cards.push(card);
  }

  // The line at infinity
  const infinityCard = [];
  for (let m = 0; m < n; m++) {
    infinityCard.push(n * n + m);
  }
  infinityCard.push(n * n + n);
  cards.push(infinityCard);

  return { cards, totalSymbols, symbolsPerCard };
}
