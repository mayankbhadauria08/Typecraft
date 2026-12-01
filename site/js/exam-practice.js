/* /exam-practice (docs/EXAM-MODES.md). Needs shared/exam-rules.js, the page kit
   and js/rewards-ui.js (the certificate picture). Works signed out; a free account saves results.
   GET  /api/exams/passages?mode= → { mode, passages: [{ id, title, text, sample, trains?, kd, words }] } (fetched when the
        learner shows interest in a test: hover, focus or a click)
   POST /api/exams/results { id, mode, passageId, typed, seconds, path, today, category } → { saved, result, verdict, categoryIgnored? }
   The category (kept in this browser only) sets the pass line where an exam allows more mistakes for some
   categories; the server uses it for this result and never stores it.
   GET  /api/exams/results → { results: [...], best, limit }
   ?batchTest=<id>: a batch's scheduled test (docs/INSTITUTES.md §16). GET /api/me/batch-tests/:id → { test, batch, institute, mine };
   POST /api/me/batch-tests/:id/start, then the result is saved with batchTestId → { batchTest: { counted, why } }.
   POST /api/exams/results/:id/certificate → { code, shared }
   Exam access (docs/EXAM-MODES.md §12): GET /api/exams/access → { exams: { mode: 'open' | 'plans' | 'closed' }, signedIn, full, saves };
   a passage the learner's plan doesn't include comes with locked: true and no text. */
(function () {
  'use strict';
  const K = window.TCK, X = window.TC_EXAMS, h = K.h, $ = (id) => document.getElementById(id);
  if (!X) return;
  const intro = $('exIntro'), choose = $('exChoose'), test = $('exTest'), input = $('exInput'), result = $('exResult');
  let M = null, P = null, want = [], started = 0, timer = 0, finished = false, lastPassage = {};
  // a trial round (DEST, DDA, RRB, CPCT): the test's screen for its trial minutes, not marked or saved
  let trial = false;
  let me = null, mePromise = K.me().then((m) => { me = m; return m; });
  const fmt = (n, d) => K.num(n, d || 0);
  /* ---------- the learner's category: only for the pass line, kept in this browser ---------- */
  const CAT_KEY = 'tc.exam.category';
  const catSelect = $('exCategory');
  let category = 'ur';
  try { const c = localStorage.getItem(CAT_KEY); if (c && X.isCategory(c)) category = c; } catch (e) { /* storage off: unreserved */ }
  if (catSelect) {
    catSelect.value = category;
    catSelect.addEventListener('change', () => {
      category = X.isCategory(catSelect.value) ? catSelect.value : 'ur';
      try { localStorage.setItem(CAT_KEY, category); } catch (e) { /* not kept: fine */ }
    });
  }

  const clock = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  /* ---------- the passages: from the server, one test's at a time ---------- */
  // only the passages this learner may type are kept; `locked` counts the rest of the full set (§12)
  const loaded = {}, pending = {}, locked = {};
  X.usePassages((mode) => loaded[mode] || []);
  function setOf(mode) {
    if (loaded[mode]) return Promise.resolve(loaded[mode]);
    if (!pending[mode]) {
      pending[mode] = K.api('GET', '/api/exams/passages?mode=' + encodeURIComponent(mode)).then((res) => {
        delete pending[mode];
        if (!res.ok) throw res;
        loaded[mode] = res.data.passages.filter((p) => !p.locked);
        locked[mode] = res.data.passages.length - loaded[mode].length;
        return loaded[mode];
      });
    }
    return pending[mode];
  }
  /** Fetches the test's passages if need be, then starts it (opts.trial: its trial round). */
  async function open(mode, passageId, btn, opts) {
    if (btn) K.busy(btn, true);
    try { await setOf(mode); } catch (res) {
      if (btn) K.busy(btn, false);
      return K.toast(K.errMsg(res, "We couldn't load the passages. Please try again."), 'bad');
    }
    if (btn) K.busy(btn, false);
    if (!loaded[mode].length) return K.toast("This test isn't available right now.", 'bad');
    begin(mode, passageId, opts);
  }

  /* ---------- who can take what (§12): every test is open to everyone unless the console says otherwise ---------- */
  let access = null;
  const fmtN = (n) => K.num(n, 0);
  async function markCards() {
    const res = await K.api('GET', '/api/exams/access');
    if (!res.ok) return;
    access = res.data;
    for (const [mode, state] of Object.entries(access.exams)) {
      const start = choose.querySelector(`[data-start="${mode}"]`), card = start && start.closest('.ex-card');
      if (!card || state === 'open') continue;
      const count = card.querySelector('.ex-count'), n = access.counts && access.counts[mode];
      if (state === 'closed') {
        card.querySelectorAll('[data-start]').forEach((b) => { b.disabled = true; });
        K.mount(count, h('span', { text: 'Not available right now' }));
      } else if (!access.full && n) {
        K.mount(count, h('span', { text: `${fmtN(n.samples)} of ${fmtN(n.total)} passages free · ` }),
          h('a', { href: access.signedIn ? '/pricing' : '/login?next=%2Fexam-practice', text: access.signedIn ? 'Full set: see plans' : 'Sign in' }));
      }
    }
  }
  // fetch as soon as a test or drill is pointed at or focused, so Start is usually instant
  const warm = (e) => { const b = e.target.closest && e.target.closest('[data-start]'); if (b) setOf(b.getAttribute('data-start')).catch(() => {}); };
  choose.addEventListener('pointerover', warm);
  choose.addEventListener('focusin', warm);

  /* ---------- choosing and starting ---------- */
  function pickPassage(mode) {
    const list = X.passages(mode);
    let tries = list.filter((p) => p.id !== lastPassage[mode]);
    if (!tries.length) tries = list;
    const p = tries[Math.floor(Math.random() * tries.length)];
    lastPassage[mode] = p.id;
    return p;
  }
  const isDrill = () => M && M.id === 'drill';
  /** Paragraphs matter (and Tab starts one) when the test marks them and the passage has them. */
  const hasParas = () => !!(M && M.paragraphs && P && /\n/.test(P.text));
  /** Starts a test with the given passage (an object, as a batch test's start sends it), the one with that id, or a new one. */
  function begin(mode, which, opts) {
    M = X.MODES[mode];
    trial = !!(opts && opts.trial && M.trial);
    P = which && typeof which === 'object' ? which : (which && X.passage(mode, which)) || pickPassage(mode);
    lastPassage[mode] = P.id; // "Take it again" gives another one
    want = X.words(P.text);
    started = 0; finished = false; clearInterval(timer); timer = 0;
    $('exTestName').textContent = isDrill() ? 'Drill: ' + P.title : (trial ? 'Trial round: ' : '') + M.name;
    $('exTestRules').textContent = trial
      ? `${M.trial} minute${M.trial === 1 ? '' : 's'} to try the screen, as in the exam: ${M.backspace ? 'Backspace works' : 'Backspace is turned off'}. It isn't marked or saved; the test comes after.`
      : M.minutes + ' minutes. ' + (M.backspace ? 'Backspace works.' : 'Backspace is turned off.') +
        (M.wordLimit ? ' You can type as many words as the passage has.' : M.restart ? ' When you reach the end, start the passage again: every word counts.' : '') +
        (M.paper ? ' In the exam the passage is printed: print it, or type from it as from a sheet.' : '') +
        (isDrill() ? ' It trains ' + P.trains + '. Drills are not saved.' : ' Goal: ' + X.goalText(M.id, category) + '.') + (M.note ? ' ' + M.note : '');
    $('exPrint').hidden = !M.paper;
    $('exPassage').classList.toggle('ex-printed', !!M.paper);
    endNoted = false;
    $('exPassageTitle').textContent = isDrill() ? '' : P.title;
    // a new line in the passage starts a paragraph: shown indented, where the Tab key goes
    if (/\n/.test(P.text)) K.mount($('exPassage'), P.text.split('\n').map((t) => h('p', { text: t })));
    else $('exPassage').textContent = P.text;
    $('exPassage').classList.toggle('ex-paras', /\n/.test(P.text));
    $('exTabNote').hidden = !hasParas();
    $('exPassage').scrollTop = 0;
    $('exWordsWrap').hidden = !M.wordLimit;
    $('exStartHint').hidden = false;
    $('exKeysNote').textContent = '';
    input.value = ''; input.disabled = false;
    $('exSubmit').disabled = true;
    showClock();
    choose.hidden = true; intro.hidden = true; result.hidden = true; test.hidden = false;
    test.scrollIntoView({ block: 'start' });
    input.focus({ preventScroll: true });
  }
  function backToChoice() {
    clearInterval(timer); timer = 0; started = 0; finished = true;
    test.hidden = true; result.hidden = true; choose.hidden = false; intro.hidden = false;
    window.scrollTo({ top: 0 });
  }
  choose.addEventListener('click', (e) => {
    const b = e.target.closest('[data-start]');
    if (b) open(b.getAttribute('data-start'), b.getAttribute('data-passage'), b, { trial: b.hasAttribute('data-trial') });
  });

  /* ---------- the clock ---------- */
  const limit = () => (trial ? M.trial : M.minutes) * 60;
  const elapsed = () => (started ? Math.min(limit(), (Date.now() - started) / 1000) : 0);
  function showClock() {
    $('exClock').textContent = clock(limit() - elapsed());
    if (M.wordLimit) $('exWords').textContent = fmt(Math.max(0, want.length - X.words(input.value).length));
  }
  function start() {
    started = Date.now();
    $('exStartHint').hidden = true; $('exSubmit').disabled = false;
    timer = setInterval(() => { showClock(); if (elapsed() >= limit()) finish(); }, 250);
  }

  /* ---------- typing: the exam's rules ---------- */
  const note = (text) => { $('exKeysNote').textContent = text; };
  const caretAtEnd = () => input.selectionStart === input.value.length && input.selectionEnd === input.value.length;
  input.addEventListener('beforeinput', (e) => {
    if (finished || !M) { e.preventDefault(); return; }
    const t = e.inputType || '';
    if (/^insertFrom(Paste|Drop)|^historyU|^historyR|insertReplacementText/.test(t)) { e.preventDefault(); note('Pasting and undo are turned off, as in the exam.'); return; }
    if (!M.backspace) {
      if (/^delete/.test(t)) { e.preventDefault(); note('Backspace is turned off in this test: keep going.'); return; }
      if (!caretAtEnd()) { e.preventDefault(); input.setSelectionRange(input.value.length, input.value.length); return; }
    }
    if (M.wordLimit && (t === 'insertLineBreak' || t === 'insertParagraph' || (e.data && /\s/.test(e.data)))) {
      const before = input.value.slice(0, input.selectionStart);
      if (X.words(before).length >= want.length && /\S$/.test(before)) { e.preventDefault(); note("You've typed as many words as the passage has. Correct mistakes, or submit."); }
    }
  });
  // Tab starts a paragraph, as in the exam; Esc then Tab leaves the box (so the keyboard never gets stuck)
  let escaped = false;
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { escaped = true; return; }
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && hasParas() && !finished && !escaped) {
      e.preventDefault();
      if (!M.backspace) input.setSelectionRange(input.value.length, input.value.length);
      input.setRangeText('\t', input.selectionStart, input.selectionEnd, 'end');
      input.dispatchEvent(new Event('input'));
      return;
    }
    escaped = false;
  });
  input.addEventListener('keydown', (e) => {
    if (!M || M.backspace) return;
    if (['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key) ||
        ((e.ctrlKey || e.metaKey) && /^[xzya]$/i.test(e.key))) { e.preventDefault(); if (/Backspace|Delete/.test(e.key)) note('Backspace is turned off in this test: keep going.'); }
  });
  ['paste', 'drop', 'cut'].forEach((ev) => input.addEventListener(ev, (e) => { e.preventDefault(); }));
  ['mouseup', 'focus', 'select'].forEach((ev) => input.addEventListener(ev, () => {
    if (M && !M.backspace && !caretAtEnd()) input.setSelectionRange(input.value.length, input.value.length);
  }));
  // the end of the passage, where the test has no word limit: RRB starts it again, the others carry on or submit
  let endNoted = false;
  input.addEventListener('input', () => {
    if (finished) return;
    if (!started && input.value.length) start();
    if (M.wordLimit) showClock();
    else if (!endNoted && X.words(input.value).length >= want.length && /\s$/.test(input.value)) {
      endNoted = true;
      note(M.restart ? 'The end of the passage: start it again from the beginning, as RRB allows. Those words count too.'
        : "That's the whole passage. Submit when you're ready: words after it count as extra words.");
    }
  });

  /* ---------- the passage on paper (Delhi Police, SSC DEO Part A) ---------- */
  $('exPrint').addEventListener('click', () => {
    let sheet = $('exPrintSheet');
    if (!sheet) { sheet = h('div', { id: 'exPrintSheet', class: 'ex-print-sheet' }); document.body.appendChild(sheet); }
    K.mount(sheet, h('h1', { text: M.name + (P.title ? ': ' + P.title : '') }), P.text.split('\n').map((t) => h('p', { text: t })),
      h('p', { class: 'ex-print-foot', text: 'TypeCraft exam practice · ' + location.host + '/exam-practice' }));
    document.body.classList.add('ex-printing');
    window.print();
  });
  window.addEventListener('afterprint', () => { document.body.classList.remove('ex-printing'); if (!finished && started) input.focus(); });
  window.addEventListener('beforeunload', (e) => { if (started && !finished) { e.preventDefault(); e.returnValue = ''; } });

  $('exSubmit').addEventListener('click', async () => {
    if (!started || finished) return;
    const left = limit() - elapsed();
    const ok = await K.confirm({ title: 'Submit now?', text: 'You still have ' + clock(left) + '. The time you used is what counts.', confirmLabel: 'Submit' });
    if (ok) finish(); else input.focus();
  });
  $('exLeave').addEventListener('click', async () => {
    if (started && !finished) {
      const ok = await K.confirm({ title: 'Leave this test?', text: "What you've typed won't be marked.", confirmLabel: 'Leave' });
      if (!ok) { input.focus(); return; }
    }
    backToChoice();
  });

  /* ---------- the result ---------- */
  function tile(label, value, sub) {
    return h('div', { class: 'stat' }, h('span', { class: 'stat-label', text: label }), h('span', { class: 'stat-value', text: value }), sub ? h('span', { class: 'stat-sub', text: sub }) : null);
  }
  function stats(r) {
    const j = r.exam, R = M.rule;
    const mk = tile('Mistakes', fmt(r.mistakes, 1), r.full + ' full, ' + r.half + ' half: ' + r.mistakesPct + '% of ' + fmt(r.words) + ' words' + (j.limitPct !== null ? ' (limit ' + j.limitPct + '%)' : ''));
    const net = tile('Net speed', fmt(r.netWpm, 1), 'words a minute');
    const gross = tile('Gross speed', fmt(r.grossWpm, 1), 'words a minute');
    const used = tile('Time used', clock(r.seconds), 'of ' + M.minutes + ' minutes');
    if (R.kind === 'errorPct') return [tile('Key depressions', fmt(r.strokes), fmt(R.strokes) + ' needed in ' + M.minutes + ' minutes'), mk, net, gross];
    if (R.kind === 'kdph') return [tile('Correct key depressions', fmt(r.correctStrokes), fmt(R.correctStrokes) + ' needed'), tile('Per hour', fmt(r.kdph), 'correct key depressions'), mk, gross];
    if (R.kind === 'net') return [tile('Net speed', fmt(r.netWpm, 1), fmt(R.wpm) + ' needed'), gross, mk, used];
    if (R.kind === 'clean') return [mk, tile('Words typed', fmt(r.words), 'of ' + fmt(r.passageWords) + ' in the drill'), gross, used];
    // the exams that take words off for mistakes: their own speed first
    return [tile('Speed after mistakes', fmt(j.speed, 1), fmt(R.wpm) + ' needed, worked out the exam\'s way'), mk, gross, j.marks !== null && j.marks !== undefined ? tile('Marks', fmt(j.marks), 'out of ' + R.marks[0][1]) : used];
  }
  function working(r) {
    const lines = (r.exam && r.exam.working || []).filter(Boolean);
    $('exWorkingWrap').hidden = !lines.length;
    K.mount($('exWorking'), lines.length ? h('ol', { class: 'ex-working' }, lines.map((l) => h('li', { text: l }))) : null);
  }
  /** Each mistake with its kind, full or half, and the rule it breaks; first, which kinds cost the most. */
  function mistakes(r) {
    const list = r.list || [];
    $('exMistakesSum').textContent = 'The mistakes, word by word (' + list.length + ')';
    $('exMistakesWrap').open = isDrill() && list.length > 0;
    $('exMistakesWrap').hidden = !list.length;   // the figures already say there were none
    const by = {};
    list.forEach((x) => { by[x.kind] = (by[x.kind] || 0) + 1; });
    const worst = Object.keys(by).sort((a, b) => by[b] - by[a]).map((k) => `${X.MISTAKES[k].name.toLowerCase()} ${by[k]} (${X.MISTAKES[k].weight})`);
    K.mount($('exMistakes'), list.length ? h('p', { class: 'muted', text: 'By kind: ' + worst.join(', ') + '.' }) : null,
      list.length ? K.table([
        { label: 'Word', num: true, value: (x) => fmt(x.at + 1) },
        { label: 'Mistake', value: (x) => h('span', { class: 'badge ' + (X.MISTAKES[x.kind].weight === 'full' ? 'badge-bad' : 'badge-warn'), text: X.MISTAKES[x.kind].name + ' (' + X.MISTAKES[x.kind].weight + ')' }) },
        { label: 'Passage', value: (x) => h('span', { class: 'mono', text: x.want || '—' }) },
        { label: 'You typed', value: (x) => h('span', { class: 'mono', text: x.got || '—' }) },
        { label: 'The rule', value: (x) => h('span', { class: 'ex-rule', text: X.MISTAKES[x.kind].rule }) },
      ], list.slice(0, 80), { caption: 'Mistakes' }) : null,
      list.length > 80 ? h('p', { class: 'muted', text: 'The first 80 are shown.' }) : null);
  }
  function verdictBox(v) {
    const box = $('exVerdict');
    box.className = 'alert ' + (v.passed ? 'alert-ok' : 'alert-info');
    box.textContent = v.text;
    const b = $('exBadge'); b.className = 'badge ' + (v.passed ? 'badge-ok' : 'badge-warn'); b.textContent = v.passed ? 'Goal met' : 'Not yet';
  }
  function finish() {
    if (finished) return;
    finished = true; clearInterval(timer); timer = 0;
    input.disabled = true;
    const seconds = Math.max(1, Math.round(elapsed() * 10) / 10);
    const typed = input.value;
    const r = X.score(M.id, P, typed, seconds, { optimal: true, category });
    const forBatch = batchRun;
    batchRun = false; // "Take it again" afterwards is practice
    test.hidden = true; result.hidden = false;
    if (trial && r.ok) return trialOver(r);
    $('exAgain').hidden = false;
    if (!r.ok) { verdictBox({ passed: false, text: r.message }); K.mount($('exStats')); K.mount($('exSave')); K.mount($('exCert')); $('exWorkingWrap').hidden = true; return; }
    $('exResultH').textContent = (isDrill() ? 'Drill: ' + P.title : M.name) + ': your result';
    verdictBox(X.verdict(r));
    K.mount($('exStats'), stats(r));
    working(r);
    mistakes(r);
    K.mount($('exCert'));
    result.focus();
    save(r, typed, forBatch, P.version);
  }

  /** The trial round's summary: what it showed, nothing marked or saved, and the test to start. */
  function trialOver(r) {
    $('exResultH').textContent = 'Trial round: ' + M.name;
    const b = $('exBadge'); b.className = 'badge badge-muted'; b.textContent = 'Trial';
    const box = $('exVerdict'); box.className = 'alert alert-info';
    box.textContent = "The trial round is over. It isn't marked or saved: the mistakes below are only for you to see.";
    K.mount($('exStats'), [tile('Gross speed', fmt(r.grossWpm, 1), 'words a minute'), tile('Mistakes', fmt(r.mistakes, 1), r.full + ' full, ' + r.half + ' half'),
      tile('Words typed', fmt(r.typedWords), 'of ' + fmt(r.passageWords) + ' in the passage'), tile('Time', clock(r.seconds), 'of the ' + M.trial + '-minute trial')]);
    $('exWorkingWrap').hidden = true;
    mistakes(r);
    K.mount($('exSave'));
    $('exAgain').hidden = true;
    const go = h('button', { type: 'button', class: 'btn btn-primary', text: 'Start the test (' + M.minutes + ' minutes)', onclick: () => begin(M.id) });
    K.mount($('exCert'), h('div', { class: 'actions' }, go,
      h('button', { type: 'button', class: 'btn btn-ghost', text: 'Another trial round', onclick: () => begin(M.id, null, { trial: true }) })));
    result.focus();
  }

  /* ---------- saving and certificates ---------- */
  function saveNote(...kids) { K.mount($('exSave'), h('p', { class: 'muted' }, kids)); }
  function newId() {
    if (window.crypto && crypto.randomUUID) return 'ex-' + crypto.randomUUID();
    return 'ex-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
  }
  const WHY = { already: 'Your first result for this test is the one that counts; this one is saved as practice.', late: 'It came in too late to count for the test; it is saved as practice.',
    not_started: 'Start the test from the box at the top to take part; this result is saved as practice.', other_test: 'This was another passage, so it is saved as practice.',
    cancelled: 'Your teacher cancelled the test; this result is saved as practice.', not_yours: "You're not in this test's batch; this result is saved as practice." };
  async function save(r, typed, forBatch, version) {
    if (isDrill()) return saveNote("Drills aren't saved: take one as often as you like.");
    if (!r.typedWords || r.seconds < 10) return saveNote('Type for longer to get a result worth saving.', forBatch ? ' Nothing was sent to your teacher.' : '');
    await mePromise;
    if (!me || !me.user) return saveNote('Want to keep your results and get a certificate when you meet the goal? ', h('a', { href: '/signup?next=%2Fexam-practice', text: 'Create a free account' }), '.');
    saveNote('Saving…');
    // a passage kept in the database is marked against the version that was typed
    const res = await K.api('POST', '/api/exams/results', { id: newId(), mode: r.mode, passageId: r.passageId, ...(version ? { passageVersion: version } : {}),
      typed, seconds: r.seconds, path: r.path, today: K.today(), category, ...(forBatch ? { batchTestId } : {}) });
    if (!res.ok) {
      const plans = res.status === 402 || (res.status === 429 && access && access.exams[r.mode] === 'plans');
      return K.mount($('exSave'), K.alert(res.status === 429 || res.status === 503 || res.status === 402 || res.status === 403 ? 'info' : 'bad', K.errMsg(res, "We couldn't save this result."),
        plans ? [' ', h('a', { href: '/pricing', text: 'See plans' })] : null));
    }
    const saved = res.data.result;
    verdictBox(res.data.verdict);
    const ignored = res.data.categoryIgnored ? ' Pass lines by category are not switched on yet, so this result was marked at the unreserved limit.' : '';
    const bt = res.data.batchTest;
    if (bt) {
      K.mount($('exSave'), K.alert(bt.counted ? 'ok' : 'info', (bt.counted ? `This result counts for ${bt.batch ? bt.batch.name : 'your batch'}'s test. Your teacher can see it, marked at the general (unreserved) limit; your category stays private.` : (WHY[bt.why] || 'It is saved as practice.')) + ignored));
      batchTest();
    } else saveNote('Saved to your exam results. ', h('a', { href: '#exHistory', text: 'See your attempts' }), '.' + ignored,
      // practising the free sample of a test that follows the plans
      locked[r.mode] ? [` You're practising the free sample: ${fmtN(loaded[r.mode].length)} of ${fmtN(loaded[r.mode].length + locked[r.mode])} passages. `, h('a', { href: '/pricing', text: 'The full set comes with a plan' }), '.'] : null);
    if (saved.passed) offerCertificate(saved);
    history();
  }
  function offerCertificate(saved) {
    const btn = h('button', { type: 'button', class: 'btn btn-primary', text: 'Get a certificate' });
    btn.addEventListener('click', async () => {
      K.busy(btn, true);
      const res = await K.api('POST', `/api/exams/results/${encodeURIComponent(saved.id)}/certificate`, {});
      K.busy(btn, false);
      if (!res.ok) return K.toast(K.errMsg(res), 'bad');
      showCertificate(saved, res.data.code);
      history();
    });
    K.mount($('exCert'), h('div', { class: 'ex-cert-offer' }, h('p', { text: 'You met the goal. Get a certificate with a code that anyone you share it with can check.' }), btn));
  }
  const verifyUrl = (code) => location.origin + '/verify/' + code;
  function showCertificate(saved, code) {
    const name = (me && me.user && me.user.fullName) || '';
    const M2 = X.MODES[saved.mode];
    // the exams that take words off their own way show that speed (as the certificate check does)
    const ownSpeed = ['forgiven', 'penalty', 'freeErrors', 'errorPctNet'].includes(M2.rule.kind);
    const data = { name, wpm: Math.floor(ownSpeed ? saved.figure.value : saved.netWpm), accuracy: Math.max(0, Math.floor(100 - saved.mistakesPct)), seconds: M2.minutes * 60, date: saved.createdAt, code, verifyAt: location.host + '/verify' };
    const pic = h('div', { class: 'ex-cert-pic' });
    if (window.TC_REWARDS_UI) K.append(pic, [K.svg(TC_REWARDS_UI.certificate(data))]);
    const copy = h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Copy the link' });
    copy.addEventListener('click', () => {
      (navigator.clipboard ? navigator.clipboard.writeText(verifyUrl(code)) : Promise.reject()).then(() => K.toast('Link copied.'), () => K.toast('Select the link and copy it.', 'bad'));
    });
    const canPrint = me && me.entitlements && K.has(me.entitlements, 'certificates');
    const print = canPrint ? h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Print', onclick: () => TC_REWARDS_UI.printCertificate(data) })
      : h('a', { class: 'btn btn-ghost btn-sm', href: '/pricing', text: 'Printing: see plans' });
    K.mount($('exCert'), h('div', { class: 'ex-cert' }, pic, h('div', { class: 'ex-cert-text' },
      h('p', null, 'Certificate code ', h('b', { class: 'mono', text: code }), '.'),
      h('p', { class: 'muted' }, 'Anyone can check it at ', h('a', { href: verifyUrl(code), text: verifyUrl(code) }), '. You can stop sharing it at any time on ', h('a', { href: '/account/certificates', text: 'your certificates page' }), '.'),
      h('div', { class: 'actions' }, copy, print))));
  }

  /* ---------- your attempts ---------- */
  async function history() {
    await mePromise;
    if (!me || !me.user) return;
    const res = await K.api('GET', '/api/exams/results');
    const host = $('exHistoryBody');
    $('exHistory').hidden = false;
    if (!res.ok) return K.mount(host, K.alert(res.status === 503 ? 'info' : 'bad', K.errMsg(res, "We couldn't load your attempts.")));
    const rows = res.data.results;
    if (!rows.length) return K.mount(host, h('p', { class: 'muted', text: 'Your saved attempts will show here.' }));
    K.mount(host, K.table([
      { label: 'Date', value: (r) => K.dateTime(r.createdAt) },
      { label: 'Test', value: (r) => r.modeName },
      { label: 'Result', value: (r) => r.figure.text },
      { label: 'Mistakes', num: true, value: (r) => r.mistakesPct + '%' },
      { label: 'Goal', value: (r) => h('span', { class: 'badge ' + (r.passed ? 'badge-ok' : 'badge-muted'), text: r.passed ? 'Met' : 'Not yet' }) },
      { label: 'Certificate', value: (r) => (r.certificate ? h('a', { class: 'mono', href: verifyUrl(r.certificate.code), text: r.certificate.code })
        : r.passed ? h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Get one', onclick: async (e) => {
          K.busy(e.currentTarget, true);
          const c = await K.api('POST', `/api/exams/results/${encodeURIComponent(r.id)}/certificate`, {});
          if (!c.ok) { K.busy(e.currentTarget, false); return K.toast(K.errMsg(c), 'bad'); }
          history();
        } }) : '—') },
    ], rows, { caption: 'Your recent exam practice attempts' }));
  }

  /* ---------- a batch's scheduled test ---------- */
  const batchTestId = K.qs('batchTest');
  let batchRun = false;
  const hm = (iso) => new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
  async function batchTest() {
    if (!batchTestId) return;
    const box = $('exBatch');
    box.hidden = false;
    await mePromise;
    if (!me || !me.user) {
      return K.mount(box, K.alert('info', "Sign in to take your batch's scheduled test. ", h('a', { href: `/login?next=${encodeURIComponent(location.pathname + location.search)}`, text: 'Sign in' })));
    }
    const res = await K.api('GET', `/api/me/batch-tests/${encodeURIComponent(batchTestId)}`);
    if (!res.ok) return K.mount(box, K.alert(res.status === 503 ? 'info' : 'bad', K.errMsg(res, "We couldn't load the test.")));
    const { test: t, batch, institute, mine } = res.data;
    const head = [h('h2', { text: `Scheduled test: ${t.modeName}` }),
      h('p', { class: 'muted', text: `For ${batch.name} at ${institute.name}. Open ${K.date(t.opensAt)}, ${hm(t.opensAt)} to ${hm(t.closesAt)}. ${t.minutes} minutes once you start typing.` }),
      t.note ? h('p', { text: t.note }) : null];
    let body;
    if (mine.result) {
      const r = mine.result;
      body = K.alert(r.passed ? 'ok' : 'info', `You took this test${mine.submittedAt ? ` at ${hm(mine.submittedAt)}` : ''}: ${r.figure.text}, mistakes ${r.mistakesPct}%. ${r.passed ? 'Goal met.' : 'Goal not met yet.'} Your teacher can see it.`);
    } else if (t.state === 'upcoming') {
      body = h('div', null, h('p', { text: `It opens at ${hm(t.opensAt)} on ${K.date(t.opensAt)}. Come back then: this page shows a Start button when it opens.` }),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Check again', onclick: batchTest }));
    } else if (t.state === 'open') {
      const btn = h('button', { type: 'button', class: 'btn btn-primary', text: mine.starts ? 'Start again' : 'Start the test' });
      btn.addEventListener('click', async () => {
        K.busy(btn, true);
        // the passage comes with the start (a teacher's own one is sent only while the test is open); the test's set is
        // fetched alongside, for "Take it again" afterwards
        const [s] = await Promise.all([K.api('POST', `/api/me/batch-tests/${encodeURIComponent(batchTestId)}/start`, {}), setOf(t.mode).catch(() => null)]);
        K.busy(btn, false);
        if (!s.ok) { K.toast(K.errMsg(s), 'bad'); return batchTest(); }
        batchRun = true;
        begin(t.mode, s.data.passage);
      });
      body = h('div', null,
        h('p', { text: `Everyone in your batch gets the same passage. The first result you submit after starting is the one that counts${mine.starts ? `; you have opened it ${mine.starts} time${mine.starts === 1 ? '' : 's'}, and your teacher sees that` : ''}. Start before ${hm(t.closesAt)}.` }),
        h('div', { class: 'actions' }, btn));
    } else {
      body = K.alert('info', t.state === 'cancelled' ? 'Your teacher cancelled this test.' : `This test closed at ${hm(t.closesAt)} on ${K.date(t.closesAt)}. You can still practise below.`);
    }
    K.mount(box, h('div', { class: 'card ex-batch-card' }, head, body));
  }

  // a drill again is the same drill; a test again is another passage
  $('exAgain').addEventListener('click', () => (isDrill() ? begin(M.id, P.id) : open(M.id)));
  $('exOther').addEventListener('click', backToChoice);
  history();
  batchTest();
  markCards();
  const want0 = K.qs('test');
  if (want0 && X.isTest(want0)) open(want0);
})();
