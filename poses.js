/* Cover rendering policy.
 * Exact local frames use the same-slug CC0 video poster. Curated actions without
 * an exact real frame show a neutral status card instead of a mismatched SVG.
 */
window.pose = function pose(id) {
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const curatedSrc = window.CURATED_POSTERS?.[id];
  if (curatedSrc) {
    const move = (window.MOVES || []).find(item => item.id === id);
    const name = escape(move?.name || id);
    const kind = window.CURATED_POSTER_KIND?.[id] === 'cover-only' ? '真人封面' : '真人首帧封面';
    return '<img class="pose exercise-photo" src="' + curatedSrc + '" alt="' + name + kind + '" loading="lazy">';
  }
  if (id.startsWith('ex-')) {
    const exercise = (window.EXTRA_EXERCISES || []).find(item => 'ex-' + item.slug === id);
    if (exercise) {
      const name = escape(exercise.nameZh || exercise.name);
      if (window.CONTENT_AUDIT_SOURCE_MISMATCHES?.has(exercise.slug)) {
        return '<div class="pose posePlaceholder" role="img" aria-label="' + name + '真人封面待补，来源素材不匹配"><b>真人封面待补</b><small>' + name + ' · 来源素材不匹配，已停用</small></div>';
      }
      const src = './assets/exercises/' + encodeURIComponent(exercise.slug) + '.webp';
      return '<img class="pose exercise-photo" src="' + src + '" alt="' + name + '真人首帧封面" loading="lazy">';
    }
  }
  const move = (window.MOVES || []).find(item => item.id === id);
  const name = escape(move?.name || id);
  return '<div class="pose posePlaceholder" role="img" aria-label="' + name + '真人封面待补"><b>真人封面待补</b><small>' + name + ' · 文字说明可用</small></div>';
};
