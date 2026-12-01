/* /institute/:id/batches/:bid. GET /api/institutes/:id/batches/:bid → { role, institute: { id, name },
   batch: { id, name, archived, students, joinCode, teachers: [{ id, name }] } };
   GET …/report → { role, since, totalLessons, students: [{ id, name, email, joinedAt, lessonsDone, level, levelName, bestWpm, accuracy,
     minutesThisWeek, lastDay, weakKeys: [{ key, rate }] }] }; …/report.csv (a download link);
   GET …/certificates → { institute, batch, students: [{ id, name, certificate: { title, test, wpm, accuracy, seconds, at, code } | null }] }.
   Admins: PUT /api/institutes/:id/batches/:bid { name | teacherIds | joining | archived, removeStudents }, POST …/code,
   POST /api/institutes/:id/students/:mid/remove, …/move { batchId }; GET /api/institutes/:id (other batches), …/staff (teachers).
   docs/INSTITUTES.md §8. */
(function () {
  'use strict';
  const K = window.TCK, h = K.h, $ = K.$;
  const parts = location.pathname.split('/');
  const id = decodeURIComponent(parts[2] || ''), bid = decodeURIComponent(parts[4] || '');
  let data = null, others = [];

  function copy(text, what) {
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => K.toast(`${what} copied.`), () => K.toast('Select it and copy it by hand.', 'bad'));
  }
  const fail = (res) => K.toast((res.error && res.error.fields && Object.values(res.error.fields)[0]) || K.errMsg(res), 'bad');
  async function change(body, okText) {
    const res = await K.api('PUT', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}`, body);
    if (!res.ok) { fail(res); return null; }
    if (okText) K.toast(okText);
    load();
    return res.data;
  }

  function code(d) {
    const b = d.batch, admin = d.role === 'admin';
    if (b.archived) return K.mount($('#ib-code'));
    const acts = admin ? [
      b.joinCode ? h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'New code', onclick: newCode }) : null,
      h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: b.joinCode ? 'Switch joining off' : 'Switch joining on',
        onclick: () => change({ joining: b.joinCode ? 'off' : 'on' }, b.joinCode ? 'Joining is off. The code no longer works.' : 'Joining is on, with a new code.') }),
    ] : [];
    if (!b.joinCode) {
      return K.mount($('#ib-code'), h('div', { class: 'card ins-code' }, h('p', { text: 'Joining is off for this batch: nobody can join it with a code.' }), h('div', { class: 'actions' }, acts)));
    }
    const link = `${location.origin}/join/${b.joinCode}`;
    K.mount($('#ib-code'), h('div', { class: 'card ins-code' },
      h('span', { class: 'muted', text: 'Join code' }),
      h('strong', { class: 'ins-code-big mono', text: b.joinCode }),
      h('p', { class: 'muted' }, 'Students open ', h('a', { href: link, text: link.replace(/^https?:\/\//, '') }), `, or go to ${location.host}/join and type the code. They sign in or create an account, confirm they are 18 or older, and take one of your seats.`),
      h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'btn btn-primary btn-sm', text: 'Copy the link', onclick: () => copy(link, 'Join link') }),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Copy the code', onclick: () => copy(b.joinCode, 'Code') }),
        acts)));
  }
  async function newCode() {
    const ok = await K.confirm({ title: 'Make a new code?', text: 'The old code and link stop working at once. Students already in the batch stay.', confirmLabel: 'Make a new code' });
    if (!ok) return;
    const res = await K.api('POST', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/code`, {});
    if (!res.ok) return fail(res);
    K.toast('New code made.');
    load();
  }

  const keyWord = (k) => (k === ' ' ? 'Space' : k.toUpperCase());
  async function students() {
    const res = await K.api('GET', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/report`);
    if (!res.ok) return K.error($('#ib-students'), res, students);
    const r = res.data, admin = r.role === 'admin', list = r.students;
    if (!list.length) {
      K.mount($('#ib-students-act'));
      return K.empty($('#ib-students'), { icon: 'users', title: 'No students yet', text: data.batch.joinCode ? 'Give them the code or the link above.' : 'Switch joining on to give students a code.' });
    }
    const quiet = list.filter((s) => !s.lastDay || s.lastDay < r.since).length;
    K.mount($('#ib-students-act'), h('span', { class: 'muted', text: `${list.length} student${list.length === 1 ? '' : 's'}${quiet ? ` · ${quiet} not practised this week` : ''}` }), ' ',
      h('a', { class: 'btn btn-ghost btn-sm', href: `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/report.csv`, download: '', text: 'Download CSV' }));
    const page = (s) => `/institute/${encodeURIComponent(id)}/students/${encodeURIComponent(s.id)}`;
    K.mount($('#ib-students'), K.table([
      { label: 'Student', value: (s) => [h('a', { href: page(s), text: s.name || s.email }), s.name ? h('div', { class: 'muted', text: s.email }) : null] },
      { label: 'Lessons', num: true, value: (s) => `${s.lessonsDone} of ${r.totalLessons}` },
      { label: 'Working on', value: (s) => `Level ${s.level}` },
      { label: 'Best speed', num: true, value: (s) => (s.bestWpm ? `${s.bestWpm} wpm` : '—') },
      { label: 'Accuracy', num: true, value: (s) => (s.accuracy == null ? '—' : `${s.accuracy}%`) },
      { label: 'This week', num: true, value: (s) => `${s.minutesThisWeek} min` },
      { label: 'Last practised', value: (s) => (s.lastDay ? [K.date(s.lastDay + 'T12:00:00+05:30'), s.lastDay < r.since ? [' ', K.badge('pending', 'Not this week')] : null] : 'Not yet') },
      { label: 'Weak keys', value: (s) => (s.weakKeys.length ? h('span', { class: 'ins-keys' }, s.weakKeys.map((k) => h('span', { class: 'kbd mono', title: `${k.rate}% mistakes`, text: keyWord(k.key) }))) : '—') },
      admin ? { label: '', value: (s) => h('div', { class: 'actions' },
        others.length ? h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Move', onclick: () => move(s) }) : null,
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Remove', onclick: () => remove(s) })) } : null,
    ].filter(Boolean), list, { caption: 'Students and their progress' }));
  }

  /* Target, assignments, exam practice and the leaderboard: GET …/teaching → { target, targetStudents: [{ id, name, best, met }],
     assignments: [{ id, kind, title, dueDay, note, done, late, overdue, todo, students: [{ id, name, state }] }],
     exams: [{ id, name, modes: { mode: { tries, best, passed, latest } } }], examModes, leaderboard: { on, rows }, lessons, today };
     PUT …/target, POST …/assignments, POST …/assignments/:aid/remove, PUT …/leaderboard. */
  const STATE = { done: ['active', 'Done'], late: ['pending', 'Done late'], overdue: ['failed', 'Not done'], todo: ['created', 'To do'] };
  const day = (d) => K.date(d + 'T12:00:00+05:30');
  async function teaching() {
    const sec = $('#ib-teach-sec');
    const res = await K.api('GET', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/teaching`);
    if (!res.ok) {
      if (res.error && res.error.code === 'teaching_not_ready') { sec.hidden = true; return; }
      sec.hidden = false; return K.error($('#ib-asg'), res, teaching);
    }
    const t = res.data;
    sec.hidden = !!data.batch.archived;
    if (data.batch.archived) return;
    // target
    K.mount($('#ib-target-act'), h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: t.target ? 'Change' : 'Set a target', onclick: () => setTarget(t.target) }));
    if (!t.target) K.mount($('#ib-target'), h('p', { class: 'muted', text: 'Give the batch a goal, like 35 words a minute at 95% accuracy. Students see it on their dashboard.' }));
    else {
      const met = t.targetStudents.filter((x) => x.met).length;
      K.mount($('#ib-target'),
        h('p', null, h('strong', { text: `${t.target.wpm} wpm at ${t.target.accuracy}% accuracy` }), t.target.dueDay ? ` by ${day(t.target.dueDay)}` : ''),
        t.target.note ? h('p', { class: 'muted', text: t.target.note }) : null,
        h('p', { class: 'muted', text: `${met} of ${t.targetStudents.length} student${t.targetStudents.length === 1 ? '' : 's'} have reached it (best speed at that accuracy in lessons, typing tests or exam practice).` }),
        t.targetStudents.length ? K.table([
          { label: 'Student', value: (x) => x.name },
          { label: 'Best', num: true, value: (x) => (x.best ? `${x.best} wpm` : '—') },
          { label: '', value: (x) => (x.met ? K.badge('active', 'Reached') : null) },
        ], t.targetStudents.slice().sort((a, b) => b.best - a.best), { caption: 'Progress to the target' }) : null);
    }
    // leaderboard
    K.mount($('#ib-board-act'), h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: t.leaderboard.on ? 'Turn off' : 'Turn on', onclick: () => board(!t.leaderboard.on) }));
    K.mount($('#ib-board'),
      h('p', { class: 'muted', text: t.leaderboard.on ? 'On: students in this batch see the top speeds of the last 7 days, with first names only.'
        : 'Off: only you see it. Turn it on to show students the top speeds of the last 7 days, with first names only.' }),
      t.leaderboard.rows.length ? h('ol', { class: 'ins-board' }, t.leaderboard.rows.map((r) => h('li', null, h('span', { text: r.name }), h('strong', { text: `${r.wpm} wpm` }))))
        : h('p', { class: 'muted', text: 'Nobody has practised in the last 7 days.' }));
    // assignments
    K.mount($('#ib-asg-act'), h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Give an assignment', onclick: () => assign(t) }));
    if (!t.assignments.length) K.mount($('#ib-asg'), h('p', { class: 'muted', text: 'No assignments. Give the batch a lesson or an exam practice test to finish by a day; you see who has done it.' }));
    else {
      K.mount($('#ib-asg'), K.table([
        { label: 'Assignment', value: (a) => [h('strong', { text: a.title }), a.note ? h('div', { class: 'muted', text: a.note }) : null] },
        { label: 'Due', value: (a) => day(a.dueDay) },
        { label: 'Done', num: true, value: (a) => `${a.done + a.late} of ${a.students.length}` },
        { label: 'Not done', value: (a) => {
          const missing = a.students.filter((x) => x.state === 'overdue' || x.state === 'todo');
          return missing.length ? h('details', null, h('summary', { text: `${missing.length} student${missing.length === 1 ? '' : 's'}` }), h('ul', { class: 'ins-names' }, missing.map((x) => h('li', null, x.name, ' ', K.badge(STATE[x.state][0], STATE[x.state][1]))))) : '—';
        } },
        { label: '', value: (a) => h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Remove', onclick: () => unassign(a) }) },
      ], t.assignments, { caption: 'Assignments' }));
    }
    // exam practice
    const tried = t.exams.filter((x) => Object.keys(x.modes).length);
    if (!tried.length) K.mount($('#ib-exams'), h('p', { class: 'muted', text: 'No exam practice tests saved by these students yet.' }));
    else {
      // a column for each test someone in the batch has taken (there are twelve)
      const modes = t.examModes.filter((m) => tried.some((x) => x.modes[m.id]));
      K.mount($('#ib-exams'), K.table([
        { label: 'Student', value: (x) => x.name },
        ...modes.map((m) => ({ label: m.short, value: (x) => {
          const r = x.modes[m.id];
          return r ? [`${r.best} wpm`, ' ', r.passed ? K.badge('active', 'Passed') : K.badge('created', `${r.tries} tr${r.tries === 1 ? 'y' : 'ies'}`)] : '—';
        } })),
      ], t.exams, { caption: 'Best exam practice result of each student' }));
    }
  }
  async function setTarget(cur) {
    const v = await K.confirm({ title: 'Target for this batch', text: 'Students see it on their dashboard, and you see who has reached it.', confirmLabel: 'Save target',
      fields: [
        { name: 'wpm', label: 'Speed (words a minute)', type: 'number', min: 5, max: 150, required: true, value: cur ? cur.wpm : 35 },
        { name: 'accuracy', label: 'Accuracy (%)', type: 'number', min: 50, max: 100, required: true, value: cur ? cur.accuracy : 95 },
        { name: 'dueDay', label: 'By (optional)', type: 'date', value: cur && cur.dueDay ? cur.dueDay : '' },
        { name: 'note', label: 'Note for students (optional)', maxlength: 200, value: cur ? cur.note : '', hint: 'For example "SSC CHSL typing test: 35 wpm".' }] });
    if (!v) return;
    const res = await K.api('PUT', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/target`, { wpm: Number(v.wpm), accuracy: Number(v.accuracy), dueDay: v.dueDay || null, note: v.note });
    if (!res.ok) return fail(res);
    K.toast('Target saved.'); teaching();
  }
  async function board(on) {
    const res = await K.api('PUT', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/leaderboard`, { on });
    if (!res.ok) return fail(res);
    K.toast(on ? 'The leaderboard is on.' : 'The leaderboard is off.'); teaching();
  }
  async function assign(t) {
    const kind = await K.confirm({ title: 'Give an assignment', text: 'What should the batch do?', confirmLabel: 'Next',
      fields: [{ name: 'kind', label: 'Kind', type: 'select', value: 'lesson', options: [{ value: 'lesson', label: 'A lesson from the course' }, { value: 'exam', label: 'An exam practice test' }] }] });
    if (!kind) return;
    const options = kind.kind === 'lesson' ? t.lessons.map((l) => ({ value: l.id, label: l.label })) : t.examModes.map((m) => ({ value: m.id, label: m.name }));
    const v = await K.confirm({ title: kind.kind === 'lesson' ? 'Give a lesson' : 'Give an exam practice test', confirmLabel: 'Give assignment',
      fields: [
        { name: 'ref', label: kind.kind === 'lesson' ? 'Lesson' : 'Test', type: 'select', value: options[0].value, options },
        { name: 'dueDay', label: 'Finish by', type: 'date', required: true, value: K.addDays(K.today(), 7) },
        { name: 'note', label: 'Note for students (optional)', maxlength: 200 }] });
    if (!v) return;
    const res = await K.api('POST', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/assignments`, { kind: kind.kind, ref: v.ref, dueDay: v.dueDay, note: v.note });
    if (!res.ok) return fail(res);
    K.toast('Assignment given.'); teaching();
  }
  async function unassign(a) {
    const ok = await K.confirm({ title: `Remove "${a.title}"?`, text: 'Students stop seeing it. What they did stays in their progress.', confirmLabel: 'Remove', danger: true });
    if (!ok) return;
    const res = await K.api('POST', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/assignments/${encodeURIComponent(a.id)}/remove`, {});
    if (!res.ok) return fail(res);
    K.toast('Removed.'); teaching();
  }

  /* Scheduled tests (§16): GET …/tests → { tests: [{ id, mode, modeName, short, minutes, passageTitle, opensAt, closesAt, note, state,
     started, submitted, passed }], students, modes: [{ id, name, minutes, fits: [min, max], passages: [{ id, title }], own: [{ id, title }] }],
     ownPassages (writing one's own is switched on), windows, today, now };
     POST …/tests { mode, passageId ('' = pick one, 'own' = ownPassage { title, text }), day, time, windowMinutes, note }; GET …/tests/:tid → { test, rows: [{ name, email, inBatch, state, starts,
     submittedAt, result: { strokes, correctStrokes, netWpm, mistakesPct, passed } | null }] }; …/tests/:tid/results.csv; POST …/tests/:tid/cancel. */
  const TEST_STATE = { upcoming: ['pending', 'Not open yet'], open: ['active', 'Open now'], closed: ['created', 'Closed'], cancelled: ['failed', 'Cancelled'] };
  const testsUrl = () => `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/tests`;
  const when = (t) => {
    const a = new Date(t.opensAt), b = new Date(t.closesAt);
    const hm = (d) => d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
    const sameDay = K.date(t.opensAt) === K.date(t.closesAt);
    return `${K.date(t.opensAt)}, ${hm(a)} to ${sameDay ? '' : `${K.date(t.closesAt)}, `}${hm(b)}`;
  };
  async function tests() {
    const sec = $('#ib-tests-sec');
    const res = await K.api('GET', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/tests`);
    if (!res.ok) {
      if (res.error && res.error.code === 'tests_not_ready') { sec.hidden = true; return; }
      sec.hidden = false; return K.error($('#ib-tests'), res, tests);
    }
    const d = res.data;
    sec.hidden = !!data.batch.archived && !d.tests.length;
    if (sec.hidden) return;
    K.mount($('#ib-tests-act'), data.batch.archived ? null : h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Schedule a test', onclick: () => schedule(d) }));
    if (!d.tests.length) {
      return K.mount($('#ib-tests'), h('p', { class: 'muted', text: 'Give the whole batch the same exam practice passage at the same time, like a mock test. Students start it from their dashboard while it is open; you get their results in one table.' }));
    }
    K.mount($('#ib-tests'), K.table([
      { label: 'Test', value: (t) => [h('strong', { text: t.modeName }), h('div', { class: 'muted', text: [t.passageTitle, t.note].filter(Boolean).join(' · ') })] },
      { label: 'Open', value: (t) => when(t) },
      { label: '', value: (t) => K.badge(TEST_STATE[t.state][0], TEST_STATE[t.state][1]) },
      { label: 'Taken', num: true, value: (t) => `${t.submitted} of ${d.students}` },
      { label: 'Goal met', num: true, value: (t) => (t.submitted ? String(t.passed) : '—') },
      { label: '', value: (t) => h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Results', onclick: () => results(t) }),
        t.state === 'upcoming' || t.state === 'open' ? h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Cancel', onclick: () => cancelTest(t) }) : null) },
    ], d.tests, { caption: 'Scheduled tests' }));
  }
  // a passage being written is kept until a test is scheduled with it (closing the dialog, or another problem, doesn't lose it)
  let draft = { title: '', text: '' };
  async function schedule(d) {
    const first = await K.confirm({ title: 'Schedule a test', text: 'Every student of this batch gets the same passage. They can start it while it is open, from their dashboard.', confirmLabel: 'Next',
      fields: [{ name: 'mode', label: 'Test', type: 'select', value: d.modes[0].id, options: d.modes.map((m) => ({ value: m.id, label: `${m.name} (${m.minutes} minutes)` })) }] });
    if (!first) return;
    const m = d.modes.find((x) => x.id === first.mode);
    const nextHour = new Date(Date.now() + 330 * 60000 + 3600000).toISOString().slice(11, 13) + ':00';
    const choices = [{ value: '', label: 'Pick one for me' }].concat(m.passages.map((p) => ({ value: p.id, label: p.title })),
      (m.own || []).map((p) => ({ value: p.id, label: `Yours: ${p.title}` })), d.ownPassages ? [{ value: 'own', label: 'Write my own passage…' }] : []);
    const v = await K.confirm({ title: `Schedule: ${m.name}`, confirmLabel: d.ownPassages ? 'Next' : 'Schedule test',
      fields: [
        { name: 'passageId', label: 'Passage', type: 'select', value: '', options: choices,
          hint: d.ownPassages ? 'A passage you write is seen only by this batch\'s students, and only once the test opens.' : null },
        { name: 'day', label: 'Day', type: 'date', required: true, value: d.today, min: d.today },
        { name: 'time', label: 'Opens at (India time)', type: 'time', required: true, value: nextHour },
        { name: 'windowMinutes', label: 'Stays open for', type: 'select', value: '60', options: d.windows.map((w) => ({ value: String(w), label: w < 60 ? `${w} minutes` : w === 1440 ? 'a whole day' : `${w / 60} hour${w === 60 ? '' : 's'}` })),
          hint: `Students must start before it closes; each then has the test's ${m.minutes} minutes.` },
        { name: 'note', label: 'Note for students (optional)', maxlength: 200, hint: 'For example "Mock test before the CHSL skill test".' }] });
    if (!v) return;
    const body = { mode: m.id, passageId: v.passageId, day: v.day, time: v.time, windowMinutes: Number(v.windowMinutes), note: v.note };
    const post = (b) => K.api('POST', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/tests`, b);
    const done = (res) => { K.toast(res.data.test.state === 'open' ? 'The test is open now.' : 'Test scheduled.'); tests(); };
    if (v.passageId !== 'own') {
      const res = await post(body);
      return res.ok ? done(res) : fail(res);
    }
    // their own passage, in a second step; asked again, with what they wrote, if it needs a change
    const fits = m.fits || [0, 0];
    const n = (x) => x.toLocaleString('en-IN');
    // roughly what the server counts: each line a paragraph, spaces single
    const keys = (t) => String(t).replace(/\r\n?/g, '\n').split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).filter(Boolean).join('\n').length;
    const count = (t) => { const k = keys(t); return `${n(k)} key depressions${k < fits[0] ? `: ${n(fits[0] - k)} more needed` : k > fits[1] ? `: ${n(k - fits[1])} too many` : ': a good length'}.`; };
    let problem = '';
    for (;;) {
      const o = await K.confirm({ title: `Your own passage: ${m.name}`, confirmLabel: 'Schedule test', error: problem,
        text: `Type or paste it. It needs ${n(fits[0])} to ${n(fits[1])} key depressions (letters, spaces and punctuation), like the real test. Each line starts a paragraph.`,
        fields: [
          { name: 'title', label: 'Title', required: true, maxlength: 80, value: draft.title, hint: 'Students see it with the test, for example "A letter to the bank manager".' },
          { name: 'text', label: 'Passage', type: 'textarea', rows: 12, required: true, value: draft.text, count,
            hint: "Only characters on an English (US) keyboard. Curly quotes, long dashes and the rupee sign are changed for you." }] });
      if (!o) return;
      draft = o;
      const res = await post({ ...body, ownPassage: draft });
      if (res.ok) { draft = { title: '', text: '' }; return done(res); }
      const f = res.error && res.error.fields;
      if (!f || !(f.ownTitle || f.ownText)) return fail(res);
      problem = f.ownTitle || f.ownText;
    }
  }
  async function cancelTest(t) {
    const ok = await K.confirm({ title: `Cancel the ${t.short} test?`, text: t.submitted ? 'Nobody else can start it. The results already in stay.' : 'Students stop seeing it.', confirmLabel: 'Cancel the test', danger: true });
    if (!ok) return;
    const res = await K.api('POST', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/tests/${encodeURIComponent(t.id)}/cancel`, {});
    if (!res.ok) return fail(res);
    K.toast('Cancelled.'); K.mount($('#ib-test-one')); tests();
  }
  const STUDENT_STATE = { submitted: ['active', 'Submitted'], started: ['pending', 'Opened, not submitted'], not_started: ['created', 'Not taken'] };
  async function results(t) {
    const box = $('#ib-test-one');
    const res = await K.api('GET', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/tests/${encodeURIComponent(t.id)}`);
    if (!res.ok) return K.error(box, res, () => results(t));
    const { test, rows } = res.data;
    // each test's own figure (key depressions, correct key depressions, net or exam speed), worked out on the server
    const first = rows.find((r) => r.result);
    const measure = [first ? first.result.figure.label : 'Result', (r) => r.figure.text];
    K.mount(box, h('article', { class: 'card ins-test-results' },
      h('div', { class: 'card-head' }, h('h3', { text: `${test.modeName}: ${when(test)}` }),
        h('a', { class: 'btn btn-ghost btn-sm', href: `${testsUrl()}/${encodeURIComponent(t.id)}/results.csv`, download: '', text: 'Download CSV' })),
      h('p', { class: 'muted', text: `${test.passageTitle}. Goal: ${test.goal}. The first result each student submitted after starting counts; "opened" counts how often they opened the passage.` +
        (test.byCategory ? ' "Met" uses the unreserved limit for everyone, so no student\'s category is shown; a student sees their own category\'s limit.' : '') }),
      K.table([
        { label: 'Student', value: (r) => [h('strong', { text: r.name || r.email }), r.inBatch ? null : h('span', { class: 'muted', text: ' (left the batch)' })] },
        { label: '', value: (r) => K.badge(STUDENT_STATE[r.state][0], STUDENT_STATE[r.state][1]) },
        { label: measure[0], num: true, value: (r) => (r.result ? measure[1](r.result) : '—') },
        { label: 'Mistakes', num: true, value: (r) => (r.result ? `${r.result.mistakesPct}%` : '—') },
        { label: 'Goal', value: (r) => (r.result ? (r.result.passed ? K.badge('active', 'Met') : K.badge('created', 'Not yet')) : '—') },
        { label: 'Opened', num: true, value: (r) => String(r.starts) },
        { label: 'Submitted', value: (r) => (r.submittedAt ? K.dateTime(r.submittedAt) : '—') },
      ], rows, { caption: `Results: ${test.modeName}` })));
    box.scrollIntoView({ block: 'nearest' });
  }

  async function certificates() {
    const sec = $('#ib-certs-sec');
    const res = await K.api('GET', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/certificates`);
    if (!res.ok) { sec.hidden = false; return K.error($('#ib-certs'), res, certificates); }
    const list = res.data.students;
    sec.hidden = !list.length;
    if (!list.length) return;
    const ready = list.filter((s) => s.certificate);
    const pictures = ready.map((s) => ({ name: s.name, wpm: s.certificate.wpm, accuracy: s.certificate.accuracy, seconds: s.certificate.seconds,
      date: s.certificate.at, code: s.certificate.code, verifyAt: location.host + '/verify', institute: res.data.institute.name }));
    K.mount($('#ib-certs-act'), ready.length && window.TC_REWARDS_UI ? h('button', { type: 'button', class: 'btn btn-primary btn-sm',
      text: `Print ${ready.length} certificate${ready.length === 1 ? '' : 's'}`, onclick: () => TC_REWARDS_UI.printCertificate(pictures) }) : null);
    K.mount($('#ib-certs'),
      h('p', { class: 'muted', text: 'Each student\u2019s best certificate: their highest speed certificate from the course, or else a passed exam practice test they made a certificate of. One a page, with your institute\u2019s name and a code anyone can check. In the print window choose your printer, or "Save as PDF".' }),
      K.table([
        { label: 'Student', value: (s) => s.name },
        { label: 'Certificate', value: (s) => (s.certificate ? s.certificate.title : h('span', { class: 'muted', text: 'None yet' })) },
        { label: 'Test', value: (s) => (s.certificate ? s.certificate.test : '—') },
        { label: 'Date', value: (s) => (s.certificate ? K.date(s.certificate.at) : '—') },
        { label: 'Code', value: (s) => (s.certificate ? (s.certificate.code ? h('span', { class: 'mono', text: s.certificate.code }) : 'Not shared') : '—') },
      ], list, { caption: 'Certificates' }));
  }
  async function move(s) {
    const v = await K.confirm({ title: `Move ${s.name || s.email}`, text: 'They keep their seat and their progress.', confirmLabel: 'Move',
      fields: [{ name: 'batchId', label: 'To batch', type: 'select', value: others[0].id, options: others.map((b) => ({ value: b.id, label: b.name })) }] });
    if (!v) return;
    const res = await K.api('POST', `/api/institutes/${encodeURIComponent(id)}/students/${encodeURIComponent(s.id)}/move`, { batchId: v.batchId });
    if (!res.ok) return fail(res);
    K.toast(`Moved to ${res.data.batch.name}.`);
    load();
  }
  async function remove(s) {
    const ok = await K.confirm({ title: `Remove ${s.name || s.email}?`, danger: true, confirmLabel: 'Remove and free the seat',
      text: 'Their seat goes back to the institute and its plan ends for them. Their progress stays theirs. To come back they need the code again.' });
    if (!ok) return;
    const res = await K.api('POST', `/api/institutes/${encodeURIComponent(id)}/students/${encodeURIComponent(s.id)}/remove`, {});
    if (!res.ok) return fail(res);
    K.toast('Removed. The seat is free.');
    load();
  }

  /* Invite students by email (admins): a spreadsheet (CSV) or a pasted list of names and emails.
     POST …/invites { students: [{ name, email }] } in parts of 25 → { sent, skipped: [{ email, why }] }; GET …/invites. */
  const EMAIL = /[^\s@,;"<>]+@[^\s@,;"<>]+\.[^\s@,;"<>]+/;
  /** Names and emails from CSV or pasted text: an email anywhere on a line, the other words are the name. */
  function parseList(text) {
    const out = [];
    for (const line of String(text || '').split(/\r?\n/)) {
      const m = line.match(EMAIL);
      if (!m) continue;
      const name = line.replace(m[0], ' ').replace(/["']/g, ' ').split(/[,;\t]/).map((x) => x.trim()).filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
      if (/^e-?mail$/i.test(m[0])) continue;
      out.push({ email: m[0].toLowerCase(), name: /^(name|email|e-mail|student)$/i.test(name) ? '' : name.slice(0, 80) });
    }
    return out;
  }
  async function invitations(d) {
    const sec = $('#ib-inv-sec');
    if (d.batch.archived) { sec.hidden = true; return; }
    const list = await K.api('GET', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/invites`);
    if (!list.ok) { sec.hidden = true; return; } // before database update 0010
    sec.hidden = false;
    const file = h('input', { type: 'file', id: 'ibInvFile', accept: '.csv,text/csv,text/plain' });
    const text = h('textarea', { id: 'ibInvText', rows: 5, placeholder: 'Asha Verma, asha@example.com\nRavi Kumar, ravi@example.com' });
    const status = h('p', { class: 'muted', 'aria-live': 'polite' });
    const btn = h('button', { type: 'submit', class: 'btn btn-primary btn-sm', text: 'Send invitations' });
    file.addEventListener('change', () => { const f = file.files && file.files[0]; if (!f) return; f.text().then((t) => { text.value = t; status.textContent = `${parseList(t).length} email addresses found.`; }); });
    const form = h('form', { class: 'ins-form', novalidate: true },
      h('p', { class: 'muted', text: d.batch.joinCode ? 'Each student gets an email with this batch’s code and link. Choose a spreadsheet saved as CSV, or paste names and emails, one student a line.'
        : 'Switch joining on first: the email carries the batch code.' }),
      h('div', { class: 'field' }, h('label', { for: 'ibInvFile', text: 'Spreadsheet (CSV)' }), file),
      h('div', { class: 'field' }, h('label', { for: 'ibInvText', text: 'Or paste' }), text),
      h('div', { class: 'actions' }, btn), status);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const people = parseList(text.value);
      if (!people.length) { status.textContent = 'No email addresses found.'; return; }
      const ok = await K.confirm({ title: `Email ${people.length} student${people.length === 1 ? '' : 's'}?`, text: 'Each gets this batch’s code and link. People already in your institute, or already invited to this batch, are skipped.', confirmLabel: 'Send' });
      if (!ok) return;
      K.busy(btn, true);
      let sent = 0, later = 0; const skipped = [];
      for (let i = 0; i < people.length; i += 25) {
        status.textContent = `Sending ${Math.min(i + 25, people.length)} of ${people.length}…`;
        const res = await K.api('POST', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}/invites`, { students: people.slice(i, i + 25) });
        if (!res.ok) { K.busy(btn, false); status.textContent = K.errMsg(res); return; }
        sent += res.data.sent.length; skipped.push(...res.data.skipped);
        later += res.data.sent.filter((x) => x.status === 'deferred').length;
      }
      K.busy(btn, false);
      text.value = ''; file.value = '';
      await invitations(data);
      // the section is drawn again: say what happened where it stays
      // TypeCraft's email allowance for the day used up: those go out later (src/mail.js)
      const wait = later ? ` ${later} of the emails go out later today or tomorrow: TypeCraft's emails for today are used up. To be quicker, share the batch's link.` : '';
      K.mount($('#ib-inv'), K.alert(skipped.length || later ? 'info' : 'ok', `Invited ${sent}.` + wait + (skipped.length ? ` Skipped ${skipped.length}: ${skipped.slice(0, 5).map((x) => `${x.email} (${x.why})`).join('; ')}${skipped.length > 5 ? '…' : ''}` : '')),
        ...Array.from($('#ib-inv').childNodes));
    });
    const rows = list.data.invites;
    K.mount($('#ib-inv'), h('div', { class: 'ins-settings' }, form,
      rows.length ? K.table([
        { label: 'Invited', value: (r) => [h('strong', { text: r.name || r.email }), r.name ? h('div', { class: 'muted', text: r.email }) : null] },
        { label: 'On', value: (r) => K.date(r.invitedAt) },
        { label: '', value: (r) => (r.joined ? K.badge('active', 'Joined') : r.emailStatus === 'sent' ? K.badge('created', 'Email sent') : r.emailStatus === 'deferred' ? K.badge('pending', 'Email goes out later') : K.badge('pending', 'Email not sent')) },
      ], rows, { caption: 'Students invited by email' }) : null));
  }

  async function settings(d) {
    const b = d.batch;
    $('#ib-admin-sec').hidden = false;
    const staffRes = await K.api('GET', `/api/institutes/${encodeURIComponent(id)}/staff`);
    const team = staffRes.ok ? staffRes.data.staff.filter((s) => s.status === 'active') : [];
    const mine = new Set(b.teachers.map((t) => t.id));
    const name = h('input', { id: 'ibName', name: 'name', value: b.name, maxlength: 60, required: true });
    const nameForm = h('form', { class: 'ins-form', novalidate: true },
      h('div', { class: 'field' }, h('label', { for: 'ibName', text: 'Batch name' }), name),
      h('div', { class: 'actions' }, h('button', { type: 'submit', class: 'btn btn-ghost btn-sm', text: 'Rename' })));
    nameForm.addEventListener('submit', (e) => { e.preventDefault(); change({ name: name.value }, 'Renamed.'); });
    const boxes = team.map((s) => h('div', { class: 'check' },
      h('input', { type: 'checkbox', id: `ibT-${s.id}`, value: s.id, checked: mine.has(s.id) }),
      h('label', { for: `ibT-${s.id}`, text: `${s.name || s.email}${s.role === 'admin' ? ' (admin)' : ''}` })));
    const teachForm = h('form', { class: 'ins-form', novalidate: true },
      h('fieldset', { class: 'field' }, h('legend', { text: 'Teachers of this batch' }),
        boxes.length ? boxes : h('p', { class: 'muted', text: 'Invite teachers on the institute page first.' }),
        h('p', { class: 'hint', text: 'Teachers see only the batches they teach. Admins see every batch.' })),
      boxes.length ? h('div', { class: 'actions' }, h('button', { type: 'submit', class: 'btn btn-ghost btn-sm', text: 'Save teachers' })) : null);
    teachForm.addEventListener('submit', (e) => {
      e.preventDefault();
      change({ teacherIds: K.$$('input[type=checkbox]', teachForm).filter((c) => c.checked).map((c) => c.value) }, 'Teachers saved.');
    });
    const archiveBtn = h('button', { type: 'button', class: b.archived ? 'btn btn-ghost btn-sm' : 'btn btn-danger btn-sm', text: b.archived ? 'Bring the batch back' : 'Archive the batch', onclick: archive });
    K.mount($('#ib-admin'), h('div', { class: 'ins-settings' }, b.archived ? null : nameForm, b.archived ? null : teachForm,
      h('div', { class: 'ins-form' }, h('p', { class: 'muted', text: b.archived ? 'Archived batches keep their history but can’t be joined.'
        : 'When a batch finishes, archive it: its students are removed and their seats go back to the institute for the next batch.' }), h('div', { class: 'actions' }, archiveBtn))));
  }
  async function archive() {
    const b = data.batch;
    if (b.archived) return change({ archived: false }, 'The batch is back. Switch joining on to give it a code.');
    const n = b.students;
    const ok = await K.confirm({ title: `Archive ${b.name}?`, danger: true, confirmLabel: n ? `Archive and free ${n} seat${n === 1 ? '' : 's'}` : 'Archive',
      text: n ? `Its ${n} student${n === 1 ? '' : 's'} will be removed and their seats freed. They keep their progress. The code stops working.` : 'The code stops working.' });
    if (!ok) return;
    const r = await change({ archived: true, removeStudents: n > 0 }, null);
    if (r) K.toast(r.freed ? `Archived. ${r.freed} seat${r.freed === 1 ? '' : 's'} freed.` : 'Archived.');
  }

  async function load() {
    const res = await K.api('GET', `/api/institutes/${encodeURIComponent(id)}/batches/${encodeURIComponent(bid)}`);
    if (!res.ok) {
      $('#ib-title').textContent = 'Batch';
      return res.status === 404 ? K.mount($('#ib-students'), K.alert('bad', K.errMsg(res))) : K.error($('#ib-students'), res, load);
    }
    data = res.data;
    const b = data.batch;
    document.title = `${b.name} – ${data.institute.name} – TypeCraft`;
    $('#ib-back').textContent = data.institute.name;
    $('#ib-back').href = `/institute/${encodeURIComponent(id)}`;
    $('#ib-title').textContent = b.name;
    $('#ib-sub').textContent = [`${b.students} student${b.students === 1 ? '' : 's'}`, b.teachers.length ? `Taught by ${b.teachers.map((t) => t.name).join(', ')}` : null].filter(Boolean).join(' · ');
    K.mount($('#ib-note'), b.archived ? K.alert('info', 'This batch is archived: nobody can join it.') : null);
    code(data);
    if (data.role === 'admin') {
      const all = await K.api('GET', `/api/institutes/${encodeURIComponent(id)}`);
      others = all.ok ? all.data.batches.filter((x) => !x.archived && x.id !== bid) : [];
    }
    students();
    teaching();
    tests();
    certificates();
    if (data.role === 'admin') { settings(data); invitations(data); } else { $('#ib-admin-sec').hidden = true; $('#ib-inv-sec').hidden = true; }
  }
  load();
})();
