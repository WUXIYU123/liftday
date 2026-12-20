/* Release bridge: keep the original hand-curated library and add audited supplements. */
(() => {
  const handMoves = Array.isArray(window.MOVES) ? window.MOVES : [];
  const supplementalMoves = Array.isArray(window.EXTRA_MOVES) ? window.EXTRA_MOVES : [];
  const handKnowledge = Array.isArray(window.KNOWLEDGE) ? window.KNOWLEDGE : [];
  const supplementalKnowledge = Array.isArray(window.EXTRA_KNOWLEDGE) ? window.EXTRA_KNOWLEDGE : [];
  window.MOVES = [...handMoves, ...supplementalMoves];
  window.KNOWLEDGE = [...handKnowledge, ...supplementalKnowledge];
  window.LIBRARY_STATS = {
    curatedMoves: handMoves.length,
    supplementalMoves: supplementalMoves.length,
    curatedKnowledge: handKnowledge.length,
    supplementalKnowledge: supplementalKnowledge.length
  };
})();
