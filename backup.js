'use strict';

(() => {
  let pending = null;
  let readVersion = 0;
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const text = (value, limit) => typeof value === 'string' && value.length <= limit;
  const range = (n, low, high) => Number.isFinite(n) && n >= low && n <= high;
  const integer = (n, low, high) => Number.isInteger(n) && range(n, low, high);
  const timestamp = n => integer(n, 0, 8640000000000000);
  const marks = ['初学', '复习', '熟悉'];
  const phases = ['热身', '力量', '有氧', '整理'];
  const setTypes = ['working', 'warmup', 'assistance', 'cardio', 'cooldown'];
  const nutritionMeals = ['早餐', '午餐', '晚餐', '加餐'];
  const exercise = id => typeof id === 'string' && !!move(id);
  const isMap = (value, test) => record(value) && Object.entries(value).every(([k, v]) => test(k, v));
  const step = item => record(item) && exercise(item.id) && phases.includes(item.phase)
    && integer(item.sets, 1, 20) && integer(item.target, 1, 3600)
    && integer(item.rest, 0, 1800) && text(item.note, 500)
    && (item.setType == null || setTypes.includes(item.setType))
    && (item.group == null || (text(item.group, 2) && (item.group === '' || /^[A-Z]{1,2}$/.test(item.group))));
  const steps = list => Array.isArray(list) && list.length > 0 && list.length <= 100 && list.every(step);
  const nutritionValid = value => value == null || (record(value)
    && record(value.targets) && ['kcal', 'protein', 'carbs', 'fat'].every(k => range(value.targets[k], 0, 50000))
    && Array.isArray(value.logs) && value.logs.length <= 5000 && value.logs.every(log => record(log)
      && typeof log.id === 'string' && /^nut-[a-z0-9-]{4,80}$/.test(log.id)
      && typeof log.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(log.day)
      && nutritionMeals.includes(log.meal) && typeof log.foodId === 'string' && /^f\d{3}$/.test(log.foodId)
      && range(log.grams, 0, 5000)));
  const weeklyPlanValid = value => value == null || (record(value) && value.version === 1
    && record(value.input) && ['health', 'hypertrophy', 'strength'].includes(value.input.goal)
    && integer(value.input.frequency, 2, 4) && [30, 45, 60].includes(value.input.minutes)
    && ['beginner', 'intermediate'].includes(value.input.experience)
    && Array.isArray(value.sessions) && value.sessions.length >= 2 && value.sessions.length <= 4
    && value.sessions.every(session => record(session) && text(session.day, 20) && text(session.name, 120)
      && typeof session.planId === 'string' && !!course(session.planId) && [30, 45, 60].includes(session.minutes)
      && steps(session.steps))
    && (value.activeDate == null || value.activeDate === '' || (typeof value.activeDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.activeDate))));
  const safetyValid = value => value == null || (record(value) && typeof value.cleared === 'boolean'
    && timestamp(value.checkedAt) && (!value.cleared || value.checkedAt > 0));

  function exerciseSession(s, finished) {
    if (!record(s) || !text(s.name, 120) || !timestamp(s.start) || !timestamp(s.paused)
        || (s.hold != null && !timestamp(s.hold)) || !steps(s.steps) || !Array.isArray(s.logs)
        || (s.feel != null && !['轻松', '适中', '吃力'].includes(s.feel))) return false;
    if (finished && (!timestamp(s.end) || !timestamp(s.elapsed))) return false;
    // Swapping a movement mid-step preserves the original movement ID on earlier sets.
    const recorded = s.steps.map(() => 0);
    for (const log of s.logs) {
      if (!record(log) || !exercise(log.id) || !integer(log.pos, 0, s.steps.length - 1)
          || typeof log.skip !== 'boolean' || !integer(log.count, 1, 3600)
          || !(log.kg === null || range(log.kg, 0, 1500))
          || !(log.rpe == null || integer(log.rpe, 1, 10)) || !timestamp(log.at)) return false;
      recorded[log.pos] = log.skip ? Infinity : recorded[log.pos] + 1;
    }
    if (finished) return true;
    const active = s.steps.some((item, i) => recorded[i] < item.sets);
    const t = s.timer;
    if (t != null && (!active || !record(t) || !['work', 'rest'].includes(t.mode)
        || !timestamp(t.end) || !timestamp(t.left)
        || (t.autoResume != null && typeof t.autoResume !== 'boolean')
        || (t.mode === 'rest' && !s.logs.length))) return false;
    const d = s.draft;
    if (d == null) return !active;
    return record(d) && integer(d.count, 1, 3600) && (d.kg === '' || range(d.kg, 0, 1500))
      && (d.rpe == null || d.rpe === '' || integer(d.rpe, 1, 10));
  }

  function validate(d) {
    const templates = d?.templates ?? [];
    const activeTemplate = d?.activeTemplate ?? null;
    const templateIds = new Set();
    const templatesValid = Array.isArray(templates) && templates.length <= 50 && templates.every(t => {
      if (!record(t) || !/^tpl-[a-z0-9-]{1,60}$/.test(t.id) || templateIds.has(t.id)
          || !text(t.name, 40) || !t.name.trim() || !steps(t.steps)) return false;
      templateIds.add(t.id);return true;
    });
    return !!(record(d) && d.version === 1 && typeof d.plan === 'string' && course(d.plan)
      && templatesValid && (activeTemplate === null || (typeof activeTemplate === 'string' && templateIds.has(activeTemplate)))
      && [30, 45, 60].includes(d.minutes)
      && isMap(d.edits, (k, list) => {
        const parts = /^([a-z]+)-(30|45|60)$/.exec(k);
        return parts && course(parts[1]) && steps(list);
      })
      && Array.isArray(d.history) && d.history.every(s => exerciseSession(s, true))
      && (d.session === null || exerciseSession(d.session, false))
      && Array.isArray(d.favorites) && d.favorites.every(id => typeof id === 'string' && (move(id) || pick(id) || /^(r|f)\d+$/.test(id)))
      && isMap(d.notes, (id, value) => exercise(id) && text(value, 120))
      && isMap(d.skills, (id, value) => exercise(id) && marks.includes(value))
      && nutritionValid(d.nutrition)
      && safetyValid(d.safety)
      && weeklyPlanValid(d.weekPlan)
      && Array.isArray(d.measurements) && d.measurements.every(item => record(item)
        && integer(item.date, -2209075200000, 8640000000000000) && (item.kg !== null || item.waist !== null)
        && (item.kg === null || range(item.kg, 1, 600)) && (item.waist === null || range(item.waist, 1, 400))));
  }

  function exportBackup() {
    try {
      const file = new Blob([JSON.stringify(db)], { type: 'application/json' });
      const anchor = document.createElement('a');
      anchor.href = URL.createObjectURL(file);
      anchor.download = '练刻-' + key(new Date()) + '-' + new Date().toTimeString().slice(0, 8).replaceAll(':', '') + '.json';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(anchor.href), 60000);
      toast('请在下载列表或「文件」里确认备份已保存');
    } catch {
      toast('无法创建备份，请检查设备存储空间后重试');
    }
  }

  async function loadFile(event) {
    const input = event.target;
    const file = input.files[0];
    input.value = '';
    const ticket = ++readVersion;
    pending = null;
    if (!file) return;
    if (file.size > 24 * 1024 * 1024) return toast('文件过大，请选择练刻导出的 JSON 备份');
    let restored;
    try {
      const contents = await file.text();
      if (ticket !== readVersion) return;
      restored = JSON.parse(contents.replace(/^\uFEFF/, ''), (k, v) => {
        if (['__proto__', 'prototype', 'constructor'].includes(k)) throw Error('非法字段');
        return v;
      });
      if (!validate(restored)) throw Error('版本或数据格式不符');
    } catch {
      if (ticket === readVersion) toast('备份无法读取或格式不匹配。本机数据保持不变。');
      return;
    }
    pending = restored;
    const summary = restored.history.length + ' 次训练、' + restored.measurements.length + ' 条身体记录、'
      + restored.favorites.length + ' 项收藏' + (restored.session ? '，另有一次未结束的训练' : '');
    modal('恢复备份', '<p>此备份包含 ' + summary + '。</p>'
      + '<p>恢复会覆盖当前设备上的所有训练、收藏、器械设置和未结束的训练。建议先导出当前记录。</p>'
      + btn('restore', '替换本机数据', 'primary full') + btn('close', '取消', 'secondary full'));
  }

  function setupImport() {
    $('#import').addEventListener('change', loadFile);
    document.addEventListener('click', event => {
      if (pending && (event.target.closest('[data-a="close"]') || event.target.classList.contains('backdrop'))) pending = null;
    }, true);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') pending = null;
    });
  }

  function confirmRestore() {
    if (!pending) return toast('请重新选择备份文件');
    try {
      pending = normalizeState(pending);
      migrationDirty = canonicalizeMoveIds(pending);
      // localStorage.setItem replaces its value atomically. Keep the in-memory state on failure.
      localStorage.setItem(storeKey, JSON.stringify(pending));
      window.LiftdayStore?.save(pending);
    } catch {
      toast('无法写入本机存储，原记录已保留。请检查可用空间。');
      return;
    }
    db = pending;
    pending = null;
    storageError = false;
    go('home');
    toast('备份已恢复到此设备');
  }

  Object.assign(window, { validate, exportBackup, setupImport, confirmRestore });
})();
