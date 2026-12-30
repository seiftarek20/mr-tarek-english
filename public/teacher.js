(() => {
'use strict';
const { $, esc, store, rpc, toast, num, mmss, app } = window.MT;
let pass = sessionStorage.getItem('mt:pass') || '';
let data = [], tab = 'results', filter = { quiz: '', q: '' };

const call = (fn, args = {}) => rpc(fn, { pass, ...args });
const when = d => new Date(d).toLocaleString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const explainError = e => e.message === 'wrong_passcode' ? 'الرقم السري غلط.' : 'مش قادرين نوصل للسيرفر. جرّب تاني كمان شوية.';

window.renderTeacher = async () => {
  if (!pass) return login();
  app.innerHTML = '<p class="boot">بنحمّل النتائج…</p>';
  try {
    data = (await call('teacher_data')).attempts;
    await window.MT.loadCustom();
    if (location.hash.startsWith('#/teacher')) draw();
  } catch (e) {
    if (e.message === 'wrong_passcode') forget();
    login(explainError(e));
  }
};

function forget() { pass = ''; sessionStorage.removeItem('mt:pass'); }

function login(error = '') {
  app.innerHTML = `<main class="quiz"><header class="qhead"><a class="btn" href="#/">رجوع</a><h1>لوحة المستر</h1><span></span></header>
    <form class="sheet login"><label for="pc">الرقم السري</label>
      <input id="pc" type="password" autocomplete="current-password" required>
      <p class="pen bad" role="alert">${esc(error)}</p>
      <button class="btn primary">ادخل</button></form></main>`;
  $('.login').onsubmit = e => {
    e.preventDefault();
    pass = $('#pc').value.trim(); sessionStorage.setItem('mt:pass', pass);
    window.renderTeacher();
  };
}

function draw() {
  const tabs = [['results', 'النتائج'], ['hard', 'أكتر أسئلة بتتغلط'], ['questions', 'أسئلتي'], ['settings', 'الإعدادات']];
  app.innerHTML = `<main class="teacher">
    <header class="qhead"><a class="btn" href="#/">الموقع</a><h1>لوحة المستر</h1><button class="btn" data-act="logout">خروج</button></header>
    <nav class="tabs">${tabs.map(([id, t]) => `<button class="btn ${tab === id ? 'primary' : ''}" data-tab="${id}" aria-current="${tab === id}">${t}</button>`).join('')}</nav>
    <section class="panel"></section></main>`;
  $('main').onclick = onClick;
  ({ results, hard, questions, settings })[tab]($('.panel'));
}

const visible = () => data.filter(a => (!filter.quiz || a.quiz_id === filter.quiz) && a.student.toLowerCase().includes(filter.q.toLowerCase()));

function results(el) {
  const quizzes = [...new Map(data.map(a => [a.quiz_id, a.quiz_title]))];
  const students = new Set(data.map(a => a.student.toLowerCase())).size;
  const avg = data.length ? Math.round(data.reduce((s, a) => s + 100 * a.score / a.total, 0) / data.length) : 0;
  const ungraded = data.filter(a => a.writing && a.writing_grade == null).length;
  el.innerHTML = `<dl class="stats"><div><dt>طلاب</dt><dd>${students}</dd></div><div><dt>محاولات</dt><dd>${data.length}</dd></div>
      <div><dt>متوسط الدرجات</dt><dd>${avg}%</dd></div><div><dt>كتابة مستنية تصحيح</dt><dd>${ungraded}</dd></div></dl>
    <div class="row filters">
      <input type="search" placeholder="دوّر باسم الطالب" value="${esc(filter.q)}" aria-label="اسم الطالب">
      <select aria-label="الاختبار"><option value="">كل الاختبارات</option>${quizzes.map(([id, t]) => `<option value="${esc(id)}" ${filter.quiz === id ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
      <button class="btn" data-act="refresh">حدّث</button><button class="btn" data-act="csv">نزّل Excel</button>
    </div>
    <div class="scroll"></div><div class="detail"></div>`;
  const table = () => {
    const rows = visible();
    $('.scroll', el).innerHTML = rows.length ? `<table><thead><tr><th>الطالب</th><th>الاختبار</th><th>الدرجة</th><th>الوقت</th><th>التاريخ</th><th>الكتابة</th><th></th></tr></thead><tbody>
      ${rows.slice(0, 500).map(a => `<tr><td>${esc(a.student)}</td><td>${esc(a.quiz_title)}</td>
        <td dir="ltr">${num(a.score)}/${num(a.total)}</td><td dir="ltr">${mmss(a.seconds)}</td><td>${when(a.created_at)}</td>
        <td>${a.writing ? `<button class="btn small" data-write="${a.id}">${a.writing_grade == null ? 'صحّح' : `${num(a.writing_grade)}/5`}</button>` : ''}</td>
        <td><button class="btn small danger" data-del="${a.id}">امسح</button></td></tr>`).join('')}
      </tbody></table>` : '<p class="note">لسه مفيش نتائج. ابعت لينك الموقع للطلبة، وأول ما حد يحل هتظهر هنا.</p>';
  };
  table();
  $('input', el).oninput = e => { filter.q = e.target.value; table(); };
  $('select', el).onchange = e => { filter.quiz = e.target.value; table(); };
}

function showWriting(id) {
  const a = data.find(x => x.id === id), w = window.BANK.writing.find(x => x.id === a.writing.id);
  const el = $('.detail');
  const part = (title, src, ans, model) => `<h3>${title}</h3><p class="note" dir="auto">${esc(src)}</p>
    <p class="answer" dir="auto">${esc(ans) || 'من غير إجابة'}</p><details><summary>الإجابة النموذجية</summary><p dir="auto">${esc(model)}</p></details>`;
  el.innerHTML = `<div class="sheet"><h2>كتابة ${esc(a.student)}</h2>
    ${w ? part('الفقرة', w.topic, a.writing.p, w.model) + part('ترجمة للعربي', w.toAr[0], a.writing.ar, w.toAr[1]) + part('ترجمة للإنجليزي', w.toEn[0], a.writing.en, w.toEn[1]) : ''}
    <form class="row grade"><label for="grade">الدرجة من 5</label>
      <input id="grade" type="number" min="0" max="5" step="0.5" required value="${a.writing_grade ?? ''}">
      <button class="btn primary">احفظ الدرجة</button></form></div>`;
  el.scrollIntoView({ behavior: 'smooth' });
  $('.grade', el).onsubmit = async e => {
    e.preventDefault();
    const grade = +$('#grade').value;
    try { await call('teacher_grade', { attempt_id: id, grade }); a.writing_grade = grade; toast('الدرجة اتحفظت'); draw(); }
    catch (err) { toast(explainError(err)); }
  };
}

function hard(el) {
  const count = {};
  data.forEach(a => (a.wrong || []).forEach(id => count[id] = (count[id] || 0) + 1));
  const bank = new Map(window.MT.allItems().map(i => [i.id, i]));
  const top = Object.entries(count).filter(([id]) => bank.has(id)).sort((a, b) => b[1] - a[1]).slice(0, 20);
  el.innerHTML = top.length ? `<p class="note">دي الأسئلة اللي محتاجة شرح تاني في الحصة.</p><ol class="hard">${top.map(([id, n]) => {
    const it = bank.get(id);
    return `<li><b>${n} مرة</b><div><p dir="ltr" lang="en">${esc(it.context?.title ? it.context.title + ': ' : '')}${esc(it.prompt)}</p><p class="note">الإجابة: <span dir="ltr">${esc(it.answer)}</span></p></div></li>`;
  }).join('')}</ol>` : '<p class="note">مفيش أخطاء متسجلة لسه.</p>';
}

const UNITS = [['teacher', 'قسم "أسئلة المستر"'], ['u1', 'الوحدة 1'], ['u2', 'الوحدة 2'], ['u3', 'الوحدة 3'], ['u4', 'الوحدة 4'], ['glimpses', 'A Glimpse of Revelation']];

function questions(el) {
  const list = window.MT.custom;
  el.innerHTML = `<form class="sheet qform">
      <h2>ضيف سؤال</h2>
      <label>مكانه<select name="unit">${UNITS.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('')}</select></label>
      <label>نوعه<select name="kind"><option value="mcq">اختياري</option><option value="tf">صح وغلط</option><option value="fix">صحّح الخطأ</option></select></label>
      <label>السؤال<textarea name="prompt" rows="2" dir="auto" required minlength="3" maxlength="500"></textarea>
        <small class="only fix">حط الكلمة الغلط بين قوسين كده: She {go} to school.</small></label>
      <div class="only mcq"><label>الإجابة الصح<input name="a" dir="auto" maxlength="200"></label>
        <label>إجابة غلط<input name="w1" dir="auto" maxlength="200"></label><label>إجابة غلط<input name="w2" dir="auto" maxlength="200"></label><label>إجابة غلط<input name="w3" dir="auto" maxlength="200"></label></div>
      <label class="only tf">الإجابة<select name="tf"><option value="true">True</option><option value="false">False</option></select></label>
      <label class="only fix">التصحيح (لو فيه أكتر من إجابة مقبولة افصلهم بفاصلة)<input name="fixes" dir="ltr" maxlength="200"></label>
      <label>شرح يظهر للطالب (اختياري)<input name="explanation" dir="auto" maxlength="500"></label>
      <button class="btn primary">ضيف السؤال</button>
    </form>
    <h2>أسئلتي (${list.length})</h2>
    <ul class="mine">${list.map(q => `<li><div><p dir="auto">${esc(q.prompt)}</p><p class="note" dir="auto">${esc(UNITS.find(u => u[0] === q.unit)?.[1])}: ${esc(q.kind === 'mcq' ? q.options[0] : q.options.join(', '))}</p></div>
      <button class="btn small danger" data-delq="${q.id}">امسح</button></li>`).join('')}</ul>`;
  const form = $('.qform', el), kind = form.elements.kind;
  const sync = () => form.querySelectorAll('.only').forEach(n => n.hidden = !n.classList.contains(kind.value));
  kind.onchange = sync; sync();
  form.onsubmit = async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    let options;
    if (f.kind === 'mcq') { options = [f.a, f.w1, f.w2, f.w3].map(s => s.trim()).filter(Boolean); if (!f.a.trim() || options.length < 2) return toast('اكتب الإجابة الصح وإجابة غلط على الأقل'); }
    else if (f.kind === 'tf') options = [f.tf];
    else { options = f.fixes.split(/[,،]/).map(s => s.trim()).filter(Boolean); if (!options.length || !/\{.+\}/.test(f.prompt)) return toast('حط الغلط بين {} واكتب التصحيح'); }
    const btn = form.querySelector('button'); btn.disabled = true;
    try {
      await call('teacher_add_question', { q: { unit: f.unit, kind: f.kind, prompt: f.prompt, options, explanation: f.explanation.trim() } });
      await window.MT.loadCustom(); toast('السؤال اتضاف'); draw();
    } catch (err) { btn.disabled = false; toast(explainError(err)); }
  };
}

function settings(el) {
  el.innerHTML = `<form class="sheet passform"><h2>غيّر الرقم السري</h2>
    <label>الرقم الجديد (8 حروف على الأقل)<input type="password" name="p" minlength="8" maxlength="60" required autocomplete="new-password"></label>
    <button class="btn primary">احفظ</button></form>`;
  $('.passform', el).onsubmit = async e => {
    e.preventDefault();
    const next = e.target.elements.p.value.trim();
    if (next.length < 8) return toast('الرقم قصير');
    try { await call('teacher_change_pass', { new_pass: next }); pass = next; sessionStorage.setItem('mt:pass', next); e.target.reset(); toast('الرقم السري اتغير'); }
    catch (err) { toast(explainError(err)); }
  };
}

function csv() {
  // Cells that start like a formula are prefixed so Excel shows them as text.
  const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const rows = [['الطالب', 'الاختبار', 'النوع', 'الدرجة', 'من', 'الكتابة من 5', 'الوقت بالثواني', 'التاريخ'],
    ...visible().map(a => [a.student, a.quiz_title, a.mode === 'exam' ? 'امتحان' : 'تدريب', a.score, a.total, a.writing_grade ?? '', a.seconds, new Date(a.created_at).toLocaleString('en-GB')])];
  const blob = new Blob(['\uFEFF' + rows.map(r => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'results.csv'; link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}

async function onClick(e) {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.tab) { tab = d.tab; draw(); }
  else if (d.act === 'logout') { forget(); location.hash = '#/'; }
  else if (d.act === 'refresh') window.renderTeacher();
  else if (d.act === 'csv') csv();
  else if (d.write) showWriting(+d.write);
  else if (d.del && confirm('تمسح النتيجة دي؟ مش هترجع تاني.')) {
    try { await call('teacher_delete_attempt', { attempt_id: +d.del }); data = data.filter(a => a.id !== +d.del); draw(); }
    catch (err) { toast(explainError(err)); }
  } else if (d.delq && confirm('تمسح السؤال ده؟')) {
    try { await call('teacher_delete_question', { question_id: +d.delq }); await window.MT.loadCustom(); draw(); }
    catch (err) { toast(explainError(err)); }
  }
}
})();
