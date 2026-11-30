/* Exam passages (docs/EXAM-MODES.md §10): the built-in passages of each exam practice test, and the extras.
   GET  /api/console/exam-passages?owner=&mode=&status= → { modes: [{ id, name, fits: [least, most], builtIn: [{ id, title, sample, kd, words }] }],
        items: [{ id, mode, modeName, title, status, sample, version, versions, kd, words, paragraphs, owner, ownerName, updatedAt, updatedBy }], can: { manage } }
   GET  /api/console/exam-passages/:id → { passage, versions: [{ version, title, text, status, kd, words, createdAt, createdBy }] }
   POST /api/console/exam-passages { mode, title, text, sample, status } → { passage }
   PUT  /api/console/exam-passages/:id { version, title?, text?, sample?, status? } → { passage } */
(function () {
  'use strict';
  var AC = window.AC, el = AC.el, doc = document;
  var byId = function (id) { return doc.getElementById(id); };
  var form = byId('filters'), data = null;
  var STATE = { live: ['Live', 'ok'], draft: ['Draft', ''], retired: ['Retired', 'warn'] };
  var n = function (x) { return Number(x).toLocaleString('en-IN'); };

  function query() {
    var q = new URLSearchParams();
    ['owner', 'mode', 'status'].forEach(function (k) { var v = form.elements[k].value; if (v) q.set(k, v); });
    byId('clearFilters').hidden = !q.toString();
    return q.toString();
  }
  function builtIns(d) {
    var box = AC.clear(byId('builtIn'));
    box.appendChild(el('div', { class: 'limit-bar' }, el('div', { class: 'limit-inner' }, [AC.icon('note'),
      el('span', { text: 'Built in: ' + d.modes.map(function (m) { return m.name + ' ' + m.builtIn.length; }).join(', ') +
        '. The first two of each are the free sample. They change with a code update; add extras here.' })])));
  }
  function row(p) {
    var s = STATE[p.status] || [p.status, ''];
    var title = data.can.manage && !p.owner ? el('button', { type: 'button', class: 'btn-link cell-link', text: p.title, on: { click: function () { edit(p); } } })
      : el('button', { type: 'button', class: 'btn-link cell-link', text: p.title, on: { click: function () { versions(p); } } });
    return el('tr', null, [
      el('td', null, [title, el('div', { class: 'cell-sub', text: (p.ownerName ? p.ownerName + ' · ' : '') + (p.updatedBy ? 'by ' + p.updatedBy + ', ' : '') + AC.fmt.dateTime(p.updatedAt) +
        (p.sample ? ' · free sample' : '') })]),
      el('td', { class: 'col-wide', text: p.modeName }),
      el('td', { class: 'num col-wide', text: n(p.kd) + ' key depressions' }),
      el('td', { class: 'num col-fit' }, p.versions > 1 ? el('button', { type: 'button', class: 'btn-link', text: p.version + ' of ' + p.versions, on: { click: function () { versions(p); } } }) : el('span', { text: '1' })),
      el('td', { class: 'col-fit' }, AC.badge(s[0], s[1]))
    ]);
  }
  function render(d) {
    data = d;
    builtIns(d);
    var body = AC.clear(byId('listBody'));
    if (!d.items.length) body.appendChild(el('tr', null, el('td', { colspan: 5, class: 'empty-cell', text: form.elements.owner.value ? 'No institute has written its own passage yet.' : 'No extra passages yet.' })));
    d.items.forEach(function (p) { body.appendChild(row(p)); });
    byId('listCount').textContent = d.items.length === 1 ? '1 passage' : d.items.length + ' passages';
    byId('list').removeAttribute('aria-busy');
  }
  function load() {
    byId('list').setAttribute('aria-busy', 'true');
    return AC.api('GET', '/api/console/exam-passages' + (query() ? '?' + query() : '')).then(render, function (err) {
      byId('list').removeAttribute('aria-busy');
      AC.clear(byId('listBody')).appendChild(el('tr', null, el('td', { colspan: 5, class: 'empty-cell', text: err.message })));
    });
  }
  form.addEventListener('change', load);
  form.addEventListener('submit', function (e) { e.preventDefault(); load(); });
  byId('clearFilters').addEventListener('click', function () { form.reset(); load(); });

  var TEXT_HINT = 'Each line is a paragraph. Curly quotes, dashes and the rupee sign become what an English (US) keyboard types.';
  function fitsText(mode) {
    var m = data && data.modes.filter(function (x) { return x.id === mode; })[0];
    return m && m.fits ? m.name + ': ' + n(m.fits[0]) + ' to ' + n(m.fits[1]) + ' key depressions.' : '';
  }
  function modeOptions() { return data.modes.map(function (m) { return { value: m.id, label: m.name + ' (' + n(m.fits[0]) + ' to ' + n(m.fits[1]) + ')' }; }); }
  function statusField(value) {
    return { name: 'status', label: 'Show it', type: 'radio', value: value || 'draft', options: [
      { value: 'draft', label: 'Not yet: keep it as a draft', hint: 'Only staff see it here.' },
      { value: 'live', label: 'Live', hint: 'In the exam practice test for learners, and for institutes to set.' },
      { value: 'retired', label: 'Retired', hint: 'Out of the test. Saved results keep their figures.' }] };
  }
  var add = byId('newPassage');
  if (add) add.addEventListener('click', function () {
    if (!data) return;
    AC.formDialog({
      title: 'New exam passage', text: 'Write it yourself, about something real but with made-up names and figures. ' + TEXT_HINT, submitLabel: 'Add the passage',
      fields: [
        { name: 'mode', label: 'Test', type: 'select', value: data.modes[0].id, options: modeOptions() },
        { name: 'title', label: 'Title', required: true, maxlength: 80, requiredText: 'Give the passage a title.' },
        { name: 'text', label: 'Passage', type: 'textarea', rows: 12, required: true, requiredText: 'Paste or type the passage.', hint: TEXT_HINT },
        { name: 'sample', label: 'Free sample: on every plan', type: 'checkbox', value: false },
        { name: 'status', label: 'Show it', type: 'radio', value: 'draft', options: [
          { value: 'draft', label: 'Not yet: keep it as a draft', hint: 'Only staff see it here.' },
          { value: 'live', label: 'Live', hint: 'In the exam practice test for learners, and for institutes to set.' }] }],
      submit: function (v) {
        return AC.api('POST', '/api/console/exam-passages', { mode: v.mode, title: v.title, text: v.text, sample: !!v.sample, status: v.status }).then(function (r) {
          AC.toast('Added: ' + r.passage.title + ' (' + n(r.passage.kd) + ' key depressions). ' + fitsText(r.passage.mode));
          load(); return true;
        });
      }
    });
  });

  function edit(p) {
    AC.api('GET', '/api/console/exam-passages/' + encodeURIComponent(p.id)).then(function (d) {
      var cur = d.passage;
      return AC.formDialog({
        title: 'Edit: ' + cur.title, text: 'Changing the title or the text saves version ' + (cur.version + 1) + '; version ' + cur.version + ' is kept. ' + fitsText(cur.mode),
        submitLabel: 'Save',
        fields: [
          { name: 'title', label: 'Title', required: true, maxlength: 80, value: cur.title },
          { name: 'text', label: 'Passage', type: 'textarea', rows: 12, required: true, value: cur.text, hint: TEXT_HINT },
          { name: 'sample', label: 'Free sample: on every plan', type: 'checkbox', value: cur.sample },
          statusField(cur.status)],
        submit: function (v) {
          return AC.api('PUT', '/api/console/exam-passages/' + encodeURIComponent(cur.id), { version: cur.version, title: v.title, text: v.text, sample: !!v.sample, status: v.status })
            .then(function (r) { AC.toast(r.unchanged ? 'Nothing changed.' : r.passage.version > cur.version ? 'Saved as version ' + r.passage.version + '.' : 'Saved.'); load(); return true; });
        }
      });
    }, function (err) { AC.toast(err.message, 'bad'); });
  }

  function versions(p) {
    AC.api('GET', '/api/console/exam-passages/' + encodeURIComponent(p.id)).then(function (d) {
      AC.show(d.passage.title, [
        el('p', { class: 'muted', text: p.modeName + (p.ownerName ? ' · ' + p.ownerName + "'s own" : '') + ' · ' + d.versions.length + (d.versions.length === 1 ? ' version' : ' versions') }),
        d.versions.map(function (v) {
          return el('details', { class: 'passage-version', open: v.version === d.passage.version }, [
            el('summary', { text: 'Version ' + v.version + ': ' + v.title + ' · ' + n(v.kd) + ' key depressions · ' + AC.fmt.dateTime(v.createdAt) + (v.createdBy ? ' by ' + v.createdBy : '') }),
            v.text.split('\n').map(function (t) { return el('p', { class: 'passage-text', text: t }); })]);
        })], { wide: true });
    }, function (err) { AC.toast(err.message, 'bad'); });
  }

  load();
})();
