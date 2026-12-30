(() => {
'use strict';
const B = window.BANK, CFG = window.CFG;
const ROUND = 10;
const app = document.getElementById('app');
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('mt:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('mt:' + k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem('mt:' + k); } catch {} }
};
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const num = n => String(Math.round(n * 10) / 10);

/* ---------- server ---------- */
async function rpc(fn, args = {}) {
  const r = await fetch(`${CFG.url}/rest/v1/rpc/${fn}`, {
    method: 'POST', headers: { apikey: CFG.key, 'Content-Type': 'application/json' }, body: JSON.stringify(args)
  });
  const text = await r.text();
  const data = text ? JSON.parse(text) : null;
  if (!r.ok) throw new Error((data && data.message) || r.status);
  return data;
}
let custom = store.get('custom', []);
async function loadCustom() {
  const r = await fetch(`${CFG.url}/rest/v1/questions?select=*&order=id`, { headers: { apikey: CFG.key } });
  if (!r.ok) throw new Error(r.status);
  const rows = await r.json();
  const changed = JSON.stringify(rows) !== JSON.stringify(custom);
  custom = rows; store.set('custom', rows);
  return changed;
}
async function sendAttempt(p) {
  try { await rpc('submit_attempt', { p }); return true; }
  catch { store.set('pending', [...store.get('pending', []), p].slice(-20)); return false; }
}
async function flushPending() {
  const list = store.get('pending', []);
  if (!list.length) return;
  store.del('pending');
  for (const p of list) await sendAttempt(p);
}

/* ---------- sound and speech ---------- */
let audio;
function beep(ok) {
  if (!store.get('sound', true)) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    (ok ? [660, 880] : [240, 180]).forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.11;
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.17);
    });
  } catch {}
}
function speak(text) {
  if (!('speechSynthesis' in window)) return toast('المتصفح ده مش بيدعم النطق');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/_+/g, ' blank ').replace(/[{}]/g, ''));
  u.lang = 'en-GB'; u.rate = 0.9;
  speechSynthesis.speak(u);
}
let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ---------- questions ---------- */
function mcq(id, row, extra) {
  const [prompt, answer, w1, w2, w3, explain] = row;
  return { id, kind: 'mcq', prompt, answer, options: shuffle([answer, w1, w2, w3].filter(Boolean)), explain: explain || '', marks: 1, ...extra };
}
const tf = (id, [prompt, val, explain], extra) => ({ id, kind: 'tf', prompt, answer: val ? 'True' : 'False', options: ['True', 'False'], explain, marks: 1, ...extra });
const fix = (id, [prompt, accept, explain], extra) => ({ id, kind: 'fix', prompt, accept, answer: accept[0], explain, marks: 1, ...extra });
function customItem(c) {
  const id = 'c' + c.id, o = c.options || [];
  if (c.kind === 'tf') return tf(id, [c.prompt, String(o[0]) === 'true', c.explanation]);
  if (c.kind === 'fix') return fix(id, [c.prompt, o.map(String), c.explanation]);
  return mcq(id, [c.prompt, o[0], o[1], o[2], o[3], c.explanation]);
}
const customFor = unit => custom.filter(c => c.unit === unit).map(customItem);
const unitItems = u => [...u.q.map((r, i) => mcq(`${u.id}:${i}`, r)), ...customFor(u.id)];
const lessonItems = l => [...l.q.map((r, i) => mcq(`${l.id}:${i}`, r)), ...l.tf.map((r, i) => tf(`${l.id}t:${i}`, r))];
const glimpseUnit = n => B.glimpseUnits.find(u => u.n === n);
const glimpseItems = () => [...B.glimpses.q.map((r, i) => mcq(`g:${i}`, r)), ...B.glimpses.tf.map((r, i) => tf(`gt:${i}`, r)), ...B.lessons.flatMap(lessonItems), ...customFor('glimpses')];
const readingItems = p => p.q.map((r, i) => mcq(`${p.id}:${i}`, r, { context: { type: 'passage', title: p.title, text: p.text } }));
const dialogItems = d => d.blanks.map((opts, i) => mcq(`${d.id}:${i}`, [`Choose the best answer for blank (${i + 1}).`, ...opts], { context: { type: 'dialog', title: d.title, lines: d.lines, n: i + 1 } }));
const fixItems = () => B.fixes.map((r, i) => fix(`f:${i}`, r));
function allItems() {
  return [...B.units.flatMap(unitItems), ...glimpseItems(), ...B.readings.flatMap(readingItems),
    ...B.dialogs.flatMap(dialogItems), ...fixItems(), ...customFor('teacher')];
}

function pick(items, n = ROUND) {
  const done = store.get('mastered', {});
  const ordered = [...shuffle(items.filter(i => !done[i.id])), ...shuffle(items.filter(i => done[i.id]))];
  return shuffle(ordered.slice(0, n));
}

function quizDef(id) {
  const u = B.units.find(x => x.id === id);
  if (u) return { title: `${u.title} (الوحدة ${u.n})`, items: () => pick(unitItems(u)) };
  const l = B.lessons.find(x => x.id === id);
  if (l) return { title: `${glimpseUnit(l.unit).title}: Unit ${l.unit}, Lesson ${l.n}`, items: () => shuffle(lessonItems(l)) };
  if (id === 'glimpses') return { title: 'A Glimpse of Revelation', items: () => pick(glimpseItems()) };
  if (id === 'reading') return { title: 'قطع الفهم', items: () => readingItems(shuffle(B.readings)[0]) };
  if (id === 'dialogs') return { title: 'المحادثات', items: () => dialogItems(shuffle(B.dialogs)[0]) };
  if (id === 'fix') return { title: 'صحّح الخطأ', items: () => pick(fixItems()) };
  if (id === 'teacher') return { title: 'أسئلة المستر', items: () => pick(customFor('teacher')) };
  if (id === 'review') return { title: 'مراجعة غلطاتي', items: () => { const w = store.get('wrong', {}); return shuffle(allItems().filter(i => w[i.id])).slice(0, 15); } };
  return null;
}

function examItems(ex) {
  const from = (ref) => { const [u, i] = ref.split(':'); return mcq(ref, B.units.find(x => x.id === u).q[+i]); };
  const tag = (section, marks) => it => ({ ...it, section, marks });
  return [
    ...dialogItems(B.dialogs.find(d => d.id === ex.dialog)).map(tag('المحادثة', 0.5)),
    ...ex.mcq.map(from).map(tag('الكلمات والقواعد', 1)),
    ...ex.fix.map(i => fix(`f:${i}`, B.fixes[i])).map(tag('صحّح الخطأ', 1)),
    ...readingItems(B.readings.find(r => r.id === ex.reading)).map(tag('القطعة', 1)),
    ...ex.gq.map(i => mcq(`g:${i}`, B.glimpses.q[i])).map(tag('A Glimpse of Revelation', 1)),
    ...ex.gtf.map(i => tf(`gt:${i}`, B.glimpses.tf[i])).map(tag('A Glimpse of Revelation', 0.5))
  ];
}

const norm = s => String(s ?? '').toLowerCase().replace(/[\u2019\u2018`]/g, "'").replace(/[.,!?;:"]/g, '').replace(/\s+/g, ' ').trim();
const isRight = (it, a) => a != null && (it.kind === 'fix' ? it.accept.map(norm).includes(norm(a)) : a === it.answer);

/* ---------- session ---------- */
let S = null, tick = null, qTick = null;
const examKey = id => 'exam:' + id;

function needName(then) {
  if (store.get('name', '').length >= 2) return then();
  const d = document.createElement('dialog');
  d.className = 'sheet modal';
  d.innerHTML = `<form method="dialog"><h2>اكتب اسمك الأول</h2>
    <p>علشان مستر طارق يعرف درجتك.</p>
    <input name="n" autocomplete="name" maxlength="60" required minlength="2" placeholder="مثلاً: أحمد محمد">
    <div class="row"><button class="btn primary" value="ok">ابدأ</button><button class="btn" value="cancel" formnovalidate>رجوع</button></div></form>`;
  document.body.append(d);
  d.addEventListener('close', () => {
    const v = d.querySelector('input').value.trim().replace(/\s+/g, ' ');
    const ok = d.returnValue === 'ok' && v.length >= 2;
    d.remove();
    if (ok) { store.set('name', v); then(); } else location.hash = '#/';
  });
  d.showModal();
}

function startPractice(id) {
  const def = quizDef(id);
  const items = def && def.items();
  if (!items || !items.length) { toast(id === 'review' ? 'مفيش غلطات تراجعها، برافو' : 'مفيش أسئلة هنا لسه'); location.hash = '#/'; return; }
  S = { quiz: id, mode: 'practice', title: def.title, items, answers: {}, timeouts: {}, i: 0, streak: 0, started: Date.now() };
  renderQuestion();
}

function startExam(id) {
  const ex = B.exams.find(e => e.id === id);
  if (!ex) return void (location.hash = '#/');
  const saved = store.get(examKey(id), null);
  S = saved || { quiz: id, mode: 'exam', title: ex.title, items: examItems(ex), answers: {}, i: 0, started: Date.now(), writingId: ex.writing, writing: { p: '', ar: '', en: '' } };
  save();
  if (saved) toast('كمّلنا من مكان ما وقفت');
  tick = setInterval(updateTimer, 1000);
  renderQuestion();
  updateTimer();
}
const save = () => { if (S && S.mode === 'exam') store.set(examKey(S.quiz), S); };
const remaining = () => Math.max(0, B.examMinutes * 60 - Math.floor((Date.now() - S.started) / 1000));
function updateTimer() {
  if (!S || S.mode !== 'exam') return;
  const left = remaining(), el = $('.timer');
  if (el) { el.textContent = mmss(left); el.classList.toggle('low', left < 300); }
  if (left === 0) { toast('الوقت خلص، الورقة اتسلّمت'); finish(); }
}

/* ---------- question screen ---------- */
function contextHTML(c) {
  if (!c) return '';
  if (c.type === 'passage') return `<div class="context" dir="ltr" lang="en"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`;
  return `<div class="context dialog" dir="ltr" lang="en"><h3>${esc(c.title)}</h3>${c.lines.map(([who, line]) =>
    `<p><b>${esc(who)}:</b> ${esc(line).replace(`(${c.n})______`, `<mark>(${c.n})______</mark>`)}</p>`).join('')}</div>`;
}
const promptHTML = it => esc(it.prompt).replace(/\{(.+?)\}/g, '<u>$1</u>');

/* The answer read back inside its sentence, so students hear the correct form. */
function fullSentence(it) {
  if (it.context?.type === 'dialog') return it.answer;
  if (it.kind === 'fix') return it.prompt.replace(/\{.+?\}/, it.answer);
  if (it.kind === 'mcq' && /_{2,}/.test(it.prompt)) return it.prompt.replace(/_{2,}/, it.answer);
  return `${it.prompt} ${it.answer}.`;
}

/* Optional per-question countdown in practice. Typing and reading questions get three times as long. */
function startCountdown(it) {
  const base = store.get('perQ', 0);
  if (!base) return;
  const index = S.i, end = Date.now() + 1000 * base * (it.context || it.kind === 'fix' ? 3 : 1);
  const step = () => {
    if (!S || S.i !== index) return clearInterval(qTick);
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    const el = $('.perq');
    if (el) { el.textContent = `⏱ ${left}`; el.classList.toggle('low', left <= 3); }
    if (left) return;
    clearInterval(qTick);
    S.timeouts[index] = true; S.streak = 0;
    remember(it, false); beep(false); renderQuestion();
    if (store.get('sound', true)) speak(fullSentence(it));
  };
  qTick = setInterval(step, 250);
  step();
}

function bubblesHTML() {
  const exam = S.mode === 'exam';
  const list = S.items.map((it, i) => {
    const a = S.answers[i];
    let cls = a != null && a !== '' ? (exam ? 'filled' : isRight(it, a) ? 'ok' : 'bad') : S.timeouts?.[i] ? 'bad' : '';
    if (i === S.i) cls += ' now';
    return exam ? `<li><button class="bubble ${cls}" data-go="${i}" aria-label="سؤال ${i + 1}">${i + 1}</button></li>`
      : `<li><span class="bubble ${cls}">${i + 1}</span></li>`;
  });
  if (exam) list.push(`<li><button class="bubble wide ${S.i === S.items.length ? 'now' : ''}" data-go="${S.items.length}">الكتابة</button></li>`);
  return `<ol class="bubbles" dir="ltr">${list.join('')}</ol>`;
}

function renderQuestion() {
  clearInterval(qTick);
  const exam = S.mode === 'exam';
  if (exam && S.i === S.items.length) return renderWriting();
  const it = S.items[S.i], a = S.answers[S.i], answered = a != null && a !== '';
  const timedOut = !exam && !!S.timeouts[S.i] && !answered;
  const reveal = !exam && (answered || timedOut);
  const perQ = store.get('perQ', 0);
  let body;
  if (it.kind === 'fix') {
    body = `<form class="fixform" dir="ltr"><label for="fix">Correct the underlined word(s)</label>
      <input id="fix" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(a || '')}" ${reveal ? 'readonly' : ''}>
      ${exam || reveal ? '' : '<button class="btn primary" type="submit">صحّح</button>'}</form>`;
  } else {
    body = `<div class="opts" dir="ltr">${it.options.map((o, k) => {
      let cls = a === o ? 'sel' : '';
      if (reveal) cls = o === it.answer ? 'ok' : a === o ? 'bad' : 'dim';
      return `<button class="opt ${cls}" data-opt="${k}" ${reveal ? 'disabled' : ''} aria-pressed="${a === o}"><span class="letter">${'abcd'[k]}</span><span lang="en">${esc(o)}</span></button>`;
    }).join('')}</div>`;
  }
  const good = reveal && isRight(it, a);
  const feedback = reveal ? `<div class="feedback ${good ? 'ok' : 'bad'}" role="status">
      <p class="pen">${good ? (S.streak >= 3 ? `${S.streak} ورا بعض، عاش` : 'صح') : timedOut ? 'الوقت خلص' : 'غلط'}</p>
      ${good ? '' : `<p>الإجابة الصح: <b dir="ltr">${esc(it.answer)}</b></p>`}
      ${it.explain ? `<p>${esc(it.explain)}</p>` : ''}
      <button class="btn small" data-act="hear">🔊 اسمع الإجابة في جملتها</button></div>` : '';
  const last = S.i === S.items.length - 1;
  app.innerHTML = `<main class="quiz">
    <header class="qhead"><a class="btn" href="#/">خروج</a><h1>${esc(S.title)}</h1>${exam ? '<span class="timer" dir="ltr"></span>' : `<button class="btn small perq" data-act="perq" title="عداد لكل سؤال، دوس علشان تغيّره">⏱ ${perQ ? `${perQ}ث` : 'بدون'}</button>`}</header>
    ${bubblesHTML()}
    <article class="sheet">
      ${it.section ? `<h2 class="section">${esc(it.section)}</h2>` : ''}
      ${contextHTML(it.context)}
      <div class="prompt" dir="ltr"><p lang="en">${promptHTML(it)}</p><button class="icon speak" aria-label="اسمع السؤال" title="اسمع السؤال">🔊</button></div>
      ${body}${feedback}
    </article>
    <nav class="qnav">
      ${exam && S.i > 0 ? '<button class="btn" data-act="prev">السابق</button>' : '<span></span>'}
      ${exam ? '<button class="btn primary" data-act="next">التالي</button>'
        : reveal ? `<button class="btn primary" data-act="next">${last ? 'شوف درجتك' : 'السؤال اللي بعده'}</button>` : ''}
    </nav>
  </main>`;

  const main = $('main');
  main.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.opt != null) answer(it.options[+b.dataset.opt]);
    else if (b.dataset.go != null) { S.i = +b.dataset.go; save(); renderQuestion(); updateTimer(); }
    else if (b.classList.contains('speak')) speak(it.context?.type === 'passage' ? `${it.context.text} ${it.prompt}` : it.prompt);
    else if (b.dataset.act === 'prev') move(-1);
    else if (b.dataset.act === 'next') move(1);
    else if (b.dataset.act === 'hear') speak(fullSentence(it));
    else if (b.dataset.act === 'perq') {
      const next = { 0: 10, 10: 20 }[perQ] || 0;
      store.set('perQ', next);
      toast(next ? `عداد ${next} ثانية لكل سؤال` : 'من غير عداد');
      renderQuestion();
    }
  };
  const form = $('.fixform');
  if (form) {
    form.onsubmit = e => { e.preventDefault(); const v = $('#fix').value.trim(); if (!v) return; if (exam) { S.answers[S.i] = v; save(); move(1); } else if (!answered) answer(v); };
    if (exam) $('#fix').oninput = e => { S.answers[S.i] = e.target.value; save(); };
  }
  if (reveal) $('[data-act="next"]')?.focus({ preventScroll: true });
  else if (!exam) startCountdown(it);
}

function answer(value) {
  const it = S.items[S.i];
  S.answers[S.i] = value;
  if (S.mode === 'exam') { save(); renderQuestion(); updateTimer(); return; }
  const ok = isRight(it, value);
  S.streak = ok ? S.streak + 1 : 0;
  remember(it, ok);
  beep(ok);
  renderQuestion();
  $('.feedback')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function remember(it, ok) {
  const m = store.get('mastered', {}), w = store.get('wrong', {});
  if (ok) { m[it.id] = 1; delete w[it.id]; } else w[it.id] = 1;
  store.set('mastered', m); store.set('wrong', w);
}
function move(d) {
  const next = S.i + d;
  if (S.mode === 'practice' && next >= S.items.length) return finish();
  S.i = Math.max(0, Math.min(next, S.items.length));
  save(); renderQuestion(); updateTimer(); window.scrollTo(0, 0);
}

function renderWriting() {
  const w = B.writing.find(x => x.id === S.writingId);
  app.innerHTML = `<main class="quiz">
    <header class="qhead"><a class="btn" href="#/">خروج</a><h1>${esc(S.title)}</h1><span class="timer" dir="ltr"></span></header>
    ${bubblesHTML()}
    <article class="sheet writing">
      <h2 class="section">الكتابة (5 درجات)</h2>
      <label dir="ltr" lang="en">Write a paragraph of six sentences on: <b>${esc(w.topic)}</b><small>${w.points.map(esc).join(' / ')}</small>
        <textarea data-w="p" rows="8" maxlength="1500" spellcheck="false">${esc(S.writing.p)}</textarea></label>
      <label>ترجم للعربي<span class="src" dir="ltr" lang="en">${esc(w.toAr[0])}</span>
        <textarea data-w="ar" rows="2" maxlength="400">${esc(S.writing.ar)}</textarea></label>
      <label>ترجم للإنجليزي<span class="src">${esc(w.toEn[0])}</span>
        <textarea data-w="en" rows="2" maxlength="400" dir="ltr" spellcheck="false">${esc(S.writing.en)}</textarea></label>
    </article>
    <nav class="qnav"><button class="btn" data-act="prev">السابق</button><button class="btn primary" data-act="submit">سلّم الورقة</button></nav>
  </main>`;
  app.querySelectorAll('textarea').forEach(t => t.oninput = () => { S.writing[t.dataset.w] = t.value; save(); });
  $('main').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.go != null) { S.i = +b.dataset.go; save(); renderQuestion(); updateTimer(); }
    else if (b.dataset.act === 'prev') move(-1);
    else if (b.dataset.act === 'submit') {
      const left = S.items.filter((_, i) => S.answers[i] == null || S.answers[i] === '').length;
      if (!left || confirm(`لسه فيه ${left} سؤال من غير إجابة. تسلّم برضه؟`)) finish();
    }
  };
  updateTimer();
}

/* ---------- result ---------- */
function finish() {
  clearInterval(tick); clearInterval(qTick);
  const s = S; if (!s) return;
  S = null;
  const exam = s.mode === 'exam';
  let score = 0, total = 0; const wrong = [];
  s.items.forEach((it, i) => {
    const ok = isRight(it, s.answers[i]);
    total += it.marks; if (ok) score += it.marks; else wrong.push(it.id);
    if (exam) remember(it, ok);
  });
  const seconds = Math.min(Math.round((Date.now() - s.started) / 1000), exam ? B.examMinutes * 60 : 86000);
  if (exam) store.del(examKey(s.quiz));
  const best = store.get('best', {});
  best[s.quiz] = Math.max(best[s.quiz] || 0, Math.round(100 * score / total));
  store.set('best', best);
  renderResult(s, score, total, seconds, wrong);
  if (s.quiz !== 'review') {
    sendAttempt({
      student: store.get('name', 'طالب'), quiz_id: s.quiz, quiz_title: s.title, mode: s.mode, score, total, seconds, wrong,
      writing: exam ? { id: s.writingId, ...s.writing } : null
    }).then(ok => {
      const el = $('.sync');
      if (el) el.textContent = ok ? 'درجتك وصلت لمستر طارق.' : 'مفيش اتصال دلوقتي. النتيجة محفوظة وهتتبعت المرة الجاية.';
      if (ok) loadBoard(s.quiz, $('.board'));
    });
  }
}

const comment = p => p >= 95 ? 'ممتاز يا بطل' : p >= 85 ? 'عاش، مستواك عالي' : p >= 70 ? 'كويس جدًا، كمّل' : p >= 50 ? 'محتاج مراجعة صغيرة' : 'راجع الدرس وحاول تاني';

function renderResult(s, score, total, seconds, wrong) {
  const pct = Math.round(100 * score / total), exam = s.mode === 'exam';
  const name = store.get('name', '');
  const share = `${name ? name + ': ' : ''}جبت ${num(score)} من ${num(total)} في "${s.title}" على منصة مستر طارق\n${location.origin}`;
  const w = exam && B.writing.find(x => x.id === s.writingId);
  const nextLesson = B.lessons[B.lessons.findIndex(l => l.id === s.quiz) + 1];
  const isLesson = B.lessons.some(l => l.id === s.quiz);
  app.innerHTML = `<main class="quiz result">
    <section class="sheet score">
      <h1>${esc(s.title)}</h1>
      <div class="mark"><svg viewBox="0 0 220 150" aria-hidden="true"><path d="M178 34C142 4 66 8 36 40C6 74 26 128 96 136C168 144 214 108 200 68C190 40 154 18 104 20"/></svg>
        <p dir="ltr"><b>${num(score)}</b><i></i><span>${num(total)}</span></p></div>
      <p class="pen big">${comment(pct)}</p>
      <p>وقتك: <span dir="ltr">${mmss(seconds)}</span></p>
      ${exam ? '<p class="note">دي درجة الأسئلة اللي بتتصحح لوحدها (15 درجة). الكتابة (5 درجات) بيصححها مستر طارق.</p>' : ''}
      <p class="sync note" role="status">${s.quiz === 'review' ? '' : 'بنبعت درجتك…'}</p>
      <div class="row center">
        ${isLesson && nextLesson ? `<a class="btn primary" href="#/quiz/${nextLesson.id}">الدرس اللي بعده</a>` : ''}
        ${wrong.length && s.quiz !== 'review' ? '<a class="btn primary" href="#/quiz/review">اتمرّن على غلطاتك</a>' : ''}
        ${wrong.length && s.quiz === 'review' ? '<button class="btn primary" data-act="again">راجع اللي لسه غلط</button>' : ''}
        ${s.quiz !== 'review' ? '<button class="btn" data-act="again">حِل تاني</button>' : ''}
        <a class="btn whats" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(share)}">ابعت على واتساب</a>
        ${pct >= 85 ? '<button class="btn gold" data-act="cert">نزّل شهادة تقدير</button>' : ''}
        <a class="btn" href="#/">الرئيسية</a>
      </div>
    </section>
    <section class="review"><h2>ورقتك بعد التصحيح</h2><ol>${s.items.map((it, i) => {
      const ok = isRight(it, s.answers[i]);
      return `<li class="${ok ? 'ok' : 'bad'}"><p dir="ltr" lang="en">${promptHTML(it)}</p>
        <p>إجابتك: <b dir="auto">${s.answers[i] ? esc(s.answers[i]) : 'من غير إجابة'}</b></p>
        ${ok ? '' : `<p>الصح: <b dir="ltr">${esc(it.answer)}</b></p>`}${it.explain ? `<p class="note">${esc(it.explain)}</p>` : ''}</li>`;
    }).join('')}</ol></section>
    ${w ? `<section class="review"><h2>قارن كتابتك بالنموذج</h2><div class="sheet">
      <h3 dir="ltr">${esc(w.topic)}</h3><p dir="ltr" lang="en">${esc(w.model)}</p>
      <p>${esc(w.toAr[1])}</p><p dir="ltr" lang="en">${esc(w.toEn[1])}</p></div></section>` : ''}
    ${s.quiz !== 'review' ? '<section class="board"></section>' : ''}
  </main>`;
  window.scrollTo(0, 0);
  if (pct >= 85) confetti();
  $('main').onclick = e => {
    const act = e.target.closest('button')?.dataset.act;
    if (act === 'again') route();
    if (act === 'cert') certificate(name, s.title, score, total);
  };
}

async function loadBoard(quiz, el, heading = true) {
  if (!el) return;
  const h = heading ? '<h2>لوحة الشرف</h2>' : '';
  el.innerHTML = h + '<p class="note">بنحمّل…</p>';
  try {
    const rows = await rpc('leaderboard', { p_quiz: quiz });
    el.innerHTML = h + (rows && rows.length
      ? `<ol class="ranks">${rows.map(r => `<li><span class="who">${esc(r.name)}</span><span dir="ltr">${num(r.score)}/${num(r.total)}</span><span class="note" dir="ltr">${mmss(r.seconds)}</span></li>`).join('')}</ol>`
      : '<p class="note">لسه محدش حل الاختبار ده. خليك أول واحد.</p>');
  } catch { el.innerHTML = h + '<p class="note">مش قادرين نحمّلها دلوقتي. جرّب كمان شوية.</p>'; }
}

function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  const colors = ['#1B2A6B', '#0F7B5F', '#D92D20', '#FFD84D'];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % 4]};animation-delay:${Math.random() * 0.6}s;animation-duration:${1.8 + Math.random() * 1.6}s`;
    box.append(p);
  }
  document.body.append(box); setTimeout(() => box.remove(), 4200);
}

async function certificate(name, title, score, total) {
  const W = 1600, H = 1130, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  try { await Promise.all([document.fonts.load('700 90px "Aref Ruqaa"', name), document.fonts.load('500 40px "Readex Pro"', title)]); } catch {}
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
  x.strokeStyle = '#1B2A6B'; x.lineWidth = 18; x.strokeRect(40, 40, W - 80, H - 80);
  x.strokeStyle = '#FFD84D'; x.lineWidth = 6; x.strokeRect(68, 68, W - 136, H - 136);
  x.direction = 'rtl'; x.textAlign = 'center';
  const line = (text, y, font, color) => { x.font = font; x.fillStyle = color; x.fillText(text, W / 2, y, W - 240); };
  line('شهادة تقدير', 240, '700 110px "Aref Ruqaa", serif', '#1B2A6B');
  line('مستر طارق يشهد إن الطالب/الطالبة', 370, '400 44px "Readex Pro", sans-serif', '#4A5170');
  line(name, 510, '700 90px "Aref Ruqaa", serif', '#0F7B5F');
  line(`حقق ${num(score)} من ${num(total)} في`, 640, '400 44px "Readex Pro", sans-serif', '#4A5170');
  line(title, 730, '600 52px "Readex Pro", sans-serif', '#1B2A6B');
  line(new Date().toLocaleDateString('ar-EG-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' }), 900, '400 36px "Readex Pro", sans-serif', '#4A5170');
  line('مع أطيب التمنيات بالتفوق', 990, '700 54px "Aref Ruqaa", serif', '#D92D20');
  c.toBlob(blob => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mr-tarek-certificate.png';
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
}

/* ---------- flashcards ---------- */
function renderCards(id) {
  const u = B.units.find(x => x.id === id);
  if (!u) return void (location.hash = '#/');
  let queue = shuffle(u.words), known = 0, flipped = false;
  const draw = () => {
    const w = queue[0];
    app.innerHTML = `<main class="quiz cards">
      <header class="qhead"><a class="btn" href="#/">خروج</a><h1>كلمات ${esc(u.title)}</h1><span dir="ltr">${known}/${u.words.length}</span></header>
      <div class="bar"><i style="width:${100 * known / u.words.length}%"></i></div>
      ${w ? `<button class="sheet card ${flipped ? 'flipped' : ''}" data-act="flip" aria-live="polite">
          <span class="word" dir="${flipped ? 'rtl' : 'ltr'}">${esc(flipped ? w[1] : w[0])}</span>
          <span class="note">${flipped ? esc(w[0]) : 'دوس علشان تشوف المعنى'}</span></button>
        <div class="row center"><button class="btn" data-act="say">اسمع النطق</button></div>
        <nav class="qnav"><button class="btn" data-act="again">لسه مش حافظها</button><button class="btn primary" data-act="knew">حافظها</button></nav>`
      : `<section class="sheet score"><p class="pen big">خلّصت كلمات الوحدة</p>
          <div class="row center"><button class="btn" data-act="restart">من الأول</button><a class="btn primary" href="#/quiz/${u.id}">اختبر نفسك</a></div></section>`}
    </main>`;
    $('main').onclick = e => {
      const act = e.target.closest('button')?.dataset.act;
      if (!act) return;
      if (act === 'say') return speak(queue[0][0]);
      if (act === 'flip') flipped = !flipped;
      else {
        flipped = false;
        if (act === 'knew') { queue.shift(); known++; }
        else if (act === 'again') { queue.splice(Math.min(3, queue.length - 1), 0, queue.shift()); }
        else if (act === 'restart') { queue = shuffle(u.words); known = 0; }
      }
      draw();
    };
  };
  draw();
}

/* ---------- home ---------- */
function masteryOf(items) {
  const m = store.get('mastered', {});
  return items.length ? Math.round(100 * items.filter(i => m[i.id]).length / items.length) : 0;
}
function renderHome() {
  const name = store.get('name', ''), best = store.get('best', {});
  const wrongCount = Object.keys(store.get('wrong', {})).length;
  const teacherCount = customFor('teacher').length;
  const sample = shuffle(B.units.flatMap(u => u.q.map((r, i) => [u.id, i])))[0];
  const sq = mcq(`${sample[0]}:${sample[1]}`, B.units.find(u => u.id === sample[0]).q[sample[1]]);
  const extra = [
    ['reading', 'قطع الفهم', 'قطعة وعليها أسئلة'],
    ['dialogs', 'المحادثات', 'كمّل الحوار'],
    ['fix', 'صحّح الخطأ', 'اكتب التصحيح بنفسك']
  ];
  if (teacherCount) extra.unshift(['teacher', 'أسئلة المستر', `${teacherCount} سؤال ضافهم مستر طارق`]);
  app.innerHTML = `<header class="top">
      <a class="brand" href="#/"><b>مستر طارق</b><span>إنجليزي أولى ثانوي أزهر، الترم الأول</span></a>
      <div class="tools">
        <button class="icon" data-act="sound" aria-label="الصوت" title="الصوت">${store.get('sound', true) ? '🔔' : '🔕'}</button>
        <button class="icon" data-act="theme" aria-label="الوضع الليلي" title="الوضع الليلي">🌓</button>
        <a class="btn" href="#/teacher">لوحة المستر</a>
      </div>
    </header>
    <main class="home">
      <section class="hero">
        <div>
          <h1>حِل السؤال، واعرف درجتك في ساعتها</h1>
          <p>تدريب على كل وحدة، دروس A Glimpse of Revelation، كروت كلمات بالنطق، ونماذج امتحان على شكل ورقة الأزهر.</p>
          <form class="namebox">
            <label for="name">اسمك</label>
            <div class="row"><input id="name" autocomplete="name" maxlength="60" value="${esc(name)}" placeholder="الاسم الأول والتاني">
            <button class="btn primary">ادخل امتحان</button></div>
          </form>
        </div>
        <article class="sheet try" dir="ltr">
          <p class="prompt" lang="en">${esc(sq.prompt)}</p>
          <div class="opts">${sq.options.map((o, k) => `<button class="opt" data-try="${k}"><span class="letter">${'abcd'[k]}</span><span lang="en">${esc(o)}</span></button>`).join('')}</div>
          <p class="pen" dir="rtl" role="status">جرّب تحل ده</p>
        </article>
      </section>

      ${wrongCount ? `<a class="mistakes" href="#/quiz/review"><b>عندك ${wrongCount} سؤال غلطت فيه</b><span>راجعهم دلوقتي</span></a>` : ''}

      <section id="exams"><h2>نماذج الامتحان</h2>
        <div class="exams">${B.exams.map(e => `<a class="sheet exam" href="#/exam/${e.id}">
          <b>${esc(e.title)}</b><span>20 درجة، ${B.examMinutes} دقيقة</span>
          <span class="pen">${store.get(examKey(e.id), null) ? 'كمّل الورقة' : best[e.id] != null ? `أحسن نتيجة ${best[e.id]}%` : 'لسه متحلش'}</span></a>`).join('')}</div>
      </section>

      <section class="glimpse"><h2 dir="ltr">A Glimpse of Revelation</h2>
        ${B.glimpseUnits.map(u => `<div class="gunit"><h3><span dir="ltr">Unit ${u.n}: ${esc(u.title)}</span><small>${esc(u.ar)}</small></h3>
          <div class="lessons">${B.lessons.filter(l => l.unit === u.n).map(l => `<a href="#/quiz/${l.id}" class="${best[l.id] >= 85 ? 'done' : ''}">
            <b>الدرس ${l.n}</b><span>${esc(l.ar)}</span><small>${best[l.id] != null ? `أحسن نتيجة ${best[l.id]}%` : `${l.q.length + l.tf.length} سؤال`}</small></a>`).join('')}</div></div>`).join('')}
        <a class="btn" href="#/quiz/glimpses">مراجعة عامة على المادة</a>
      </section>

      <section><h2>الوحدات</h2>
        <ol class="units">${B.units.map(u => { const p = masteryOf(unitItems(u)); return `<li>
          <span class="num">${u.n}</span>
          <div class="info"><h3 dir="ltr">${esc(u.title)}</h3><p>${esc(u.ar)}. القواعد: ${esc(u.grammar)}</p>
            <div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>
            <small>حفظت ${p}%</small></div>
          <div class="row"><a class="btn primary" href="#/quiz/${u.id}">تدريب</a><a class="btn" href="#/cards/${u.id}">الكلمات</a></div>
        </li>`; }).join('')}</ol>
      </section>

      <section><h2>باقي أجزاء الورقة</h2>
        <div class="parts">${extra.map(([id, t, d]) => `<a href="#/quiz/${id}"><b>${esc(t)}</b><span>${esc(d)}</span></a>`).join('')}</div>
      </section>

      <section class="boardwrap">
        <h2>لوحة الشرف</h2>
        <label for="boardpick">اختار الاختبار</label>
        <select id="boardpick">
          ${B.exams.map(e => `<option value="${e.id}">${esc(e.title)}</option>`).join('')}
          ${B.units.map(u => `<option value="${u.id}">${esc(u.title)}</option>`).join('')}
          <option value="glimpses">A Glimpse of Revelation</option>
          ${B.lessons.map(l => `<option value="${l.id}">Unit ${l.unit}, Lesson ${l.n}</option>`).join('')}
        </select>
        <div class="board"></div>
      </section>
    </main>
    <footer>منصة مستر طارق للغة الإنجليزية</footer>`;

  const nameInput = $('#name');
  nameInput.onchange = () => { const v = nameInput.value.trim().replace(/\s+/g, ' '); if (v.length >= 2) store.set('name', v); else store.del('name'); };
  $('.namebox').onsubmit = e => { e.preventDefault(); nameInput.onchange(); $('#exams').scrollIntoView({ behavior: 'smooth' }); if (!store.get('name', '')) { nameInput.focus(); toast('اكتب اسمك الأول'); } };
  const board = $('.boardwrap .board'), sel = $('#boardpick');
  sel.onchange = () => loadBoard(sel.value, board, false);
  loadBoard(sel.value, board, false);
  app.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.try != null) {
      const chosen = sq.options[+b.dataset.try], ok = chosen === sq.answer;
      app.querySelectorAll('[data-try]').forEach(x => { const o = sq.options[+x.dataset.try]; x.disabled = true; x.className = 'opt ' + (o === sq.answer ? 'ok' : o === chosen ? 'bad' : 'dim'); });
      const pen = $('.try .pen'); pen.textContent = `${ok ? 'صح، برافو.' : 'لأ.'} ${sq.explain}`; pen.classList.toggle('bad', !ok);
      beep(ok);
    }
    if (b.dataset.act === 'sound') { const v = !store.get('sound', true); store.set('sound', v); b.textContent = v ? '🔔' : '🔕'; }
    if (b.dataset.act === 'theme') {
      const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next; store.set('theme', next);
    }
  };
}

/* ---------- router ---------- */
function route() {
  clearInterval(tick); clearInterval(qTick); S = null; app.onclick = null;
  document.querySelectorAll('.confetti').forEach(c => c.remove());
  window.speechSynthesis?.cancel();
  document.querySelectorAll('dialog').forEach(d => d.remove());
  const [, page, id] = location.hash.split('/');
  window.scrollTo(0, 0);
  if (page === 'quiz') return needName(() => startPractice(id));
  if (page === 'exam') return needName(() => startExam(id));
  if (page === 'cards') return renderCards(id);
  if (page === 'teacher') return window.renderTeacher();
  renderHome();
}

document.addEventListener('keydown', e => {
  if (!S || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const k = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
  if (e.key.length === 1 && k >= 0) app.querySelectorAll('.opt')[k]?.click();
});

window.MT = { $, esc, store, rpc, toast, num, mmss, app, allItems, get custom() { return custom; }, loadCustom };

window.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('hashchange', route);
  route();
  loadCustom().then(changed => { if (changed && !location.hash.replace('#/', '')) renderHome(); }).catch(() => {});
  flushPending();
});
})();
