// Measured with search-cases.json: unrelated questions stay below 0.55 and
// relevant ones score above 0.65. Measure again if the model changes.
export const MIN_SCORE = 0.6;

export function search(
  index,
  queryVector,
  { limit = 5, minScore = MIN_SCORE } = {},
) {
  return index.chunks
    .map(({ vector, ...chunk }) => ({
      ...chunk,
      score: vector.reduce((sum, value, i) => sum + value * queryVector[i], 0),
    }))
    .filter(({ score }) => score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
