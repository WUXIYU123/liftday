/* Release bridge: merge the hand-curated library with audited supplements.
 *
 * The curated cards are canonical when a supplement has the same Chinese name.
 * This keeps the richer hand-written guidance in one card while exposing an
 * alias table so old plans/history that used an ex-* id can still resolve.
 */
(() => {
  const handMoves = Array.isArray(window.MOVES) ? window.MOVES : [];
  const supplementalMoves = Array.isArray(window.EXTRA_MOVES) ? window.EXTRA_MOVES : [];
  const handKnowledge = Array.isArray(window.KNOWLEDGE) ? window.KNOWLEDGE : [];
  const supplementalKnowledge = Array.isArray(window.EXTRA_KNOWLEDGE) ? window.EXTRA_KNOWLEDGE : [];

  // Ignore punctuation and spacing only. Distinct variants such as “自重臀桥”
  // and “臀桥” remain separate because the name itself conveys a different
  // prescription or setup.
  const nameKey = value => String(value || '')
    .toLowerCase()
    .replace(/\s/g, '')
    .replace(/[·•・()（）\[\]【】_—、,，:：\-]/g, '');

  const canonical = [...handMoves];
  const byName = new Map(handMoves.map(move => [nameKey(move.name), move]));
  const aliases = {};
  const suppressed = [];

  for (const supplement of supplementalMoves) {
    const key = nameKey(supplement.name);
    const existing = byName.get(key);
    if (!existing) {
      canonical.push(supplement);
      byName.set(key, supplement);
      continue;
    }

    // Prefer the curated card. Keep the source relationship on that card for
    // debugging/export and resolve the old supplemental id through aliases.
    aliases[supplement.id] = existing.id;
    existing.duplicateSources = [...(existing.duplicateSources || []), {
      id: supplement.id,
      sourceId: supplement.sourceId,
      slug: supplement.slug,
      source: supplement.source,
      video: supplement.video || null
    }];
    suppressed.push(supplement);
  }

  window.MOVE_ALIASES = aliases;
  window.ALL_MOVES = [...handMoves, ...supplementalMoves];
  window.MOVES = canonical;
  window.KNOWLEDGE = [...handKnowledge, ...supplementalKnowledge];
  window.LIBRARY_STATS = {
    curatedMoves: handMoves.length,
    supplementalMoves: supplementalMoves.length,
    dedupedMoves: canonical.length,
    suppressedMoves: suppressed.length,
    curatedKnowledge: handKnowledge.length,
    supplementalKnowledge: supplementalKnowledge.length
  };
})();
