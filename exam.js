(() => {
  'use strict';

  const questions = window.ExamQuestions;
  const { esc } = window.StudyMath;
  const main = document.querySelector('#main');
  const dialog = document.querySelector('#study-dialog');
  const dialogBody = document.querySelector('#dialog-body');
  const dialogTitle = document.querySelector('#dialog-title');
  const storageKey = 'calculus-homework-ch10-11-v1';
  let state;
  try { state = JSON.parse(localStorage.getItem(storageKey)); } catch {}
  state = { lang: 'en', items: {}, notes: '', ink: [], ...state };

  const chapters = Object.entries({
    10: ['Further differentiation', 'Turunan lanjutan'],
    11: ['Further integration', 'Integral lanjutan']
  });
  const allQuestions = Object.values(questions).flat();
  const optionalCount = allQuestions.filter(question => question.optional).length;
  const byId = new Map(allQuestions.map(question => [question.id, question]));
  const L = (en, id) => state.lang === 'en' ? en : id;
  const label = words => L(...words);
  const chapterName = number => L(`Chapter ${number}`, `Bab ${number}`);
  const item = id => state.items[id] ||= { text: '' };

  function preserve() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
  }

  const mathCache = new Map();
  function math(text) {
    return text.split(/⟦([^⟧]*)⟧/g).map((chunk, index) => {
      if (index % 2 === 0) return esc(chunk);
      if (mathCache.has(chunk)) return mathCache.get(chunk);
      let html;
      try {
        html = `<span class="math-fragment${chunk.length >= 52 ? ' long-math' : ''}">${window.katex.renderToString(chunk, { throwOnError: true, strict: 'ignore' })}</span>`;
      } catch {
        html = `<span class="math-fallback">${esc(chunk)}</span>`;
      }
      mathCache.set(chunk, html);
      return html;
    }).join('');
  }

  function navigation() {
    document.documentElement.lang = state.lang;
    document.title = L('Calculus Homework · Chapters 10–11', 'PR Calculus · Bab 10–11');
    document.querySelector('#skip').textContent = L('Skip to content', 'Lewati ke konten');
    document.querySelector('#brand-title').textContent = document.title;
    document.querySelector('#close-dialog').setAttribute('aria-label', L('Close', 'Tutup'));
    document.querySelector('#nav').setAttribute('aria-label', L('Study tools and language', 'Alat belajar dan bahasa'));
    document.querySelector('#nav').innerHTML = `
      <button type="button" data-dialog="formula">${L('Formulas', 'Rumus')}</button>
      <button type="button" data-dialog="scratch">${L('Scratchpad', 'Coretan')}</button>
      <div class="locale" role="group" aria-label="${L('Language', 'Bahasa')}">
        <button type="button" data-lang="id" lang="id" aria-label="Bahasa Indonesia" aria-pressed="${state.lang === 'id'}">IN</button>
        <button type="button" data-lang="en" lang="en" aria-label="English" aria-pressed="${state.lang === 'en'}">EN</button>
      </div>`;
    document.querySelector('#foot').innerHTML = `<span>${document.title}</span><div>
      <button type="button" data-dialog="progress">${L('Progress', 'Progres')}</button>
      <button type="button" data-dialog="references">${L('References', 'Rujukan materi')}</button>
    </div>`;
  }

  function prompt(q) {
    return `<div class="prompt">
      ${q.setup[0] ? `<p class="question-setup">${math(label(q.setup))}</p>` : ''}
      <ol class="question-parts${q.parts.length === 1 ? ' single-part' : ''}">
        ${q.parts.map((part, i) => `<li class="part-row">
          ${q.parts.length > 1 ? `<span class="part-label">(${String.fromCharCode(97 + i)})</span>` : ''}
          <p>${math(label(part.text))}</p><span class="marks" aria-label="${part.marks} ${L('marks', 'poin')}">[${part.marks}]</span>
        </li>`).join('')}
      </ol>
    </div>`;
  }

  function questionCard(q, number, index) {
    const prefix = `${number}.${index + 1}`;
    return `<article class="panel question-panel" id="soal-${q.id}" data-question="${q.id}" aria-labelledby="title-${q.id}">
      <div class="question-heading"><span class="question-number">${prefix}</span><h3 id="title-${q.id}" tabindex="-1">${label(q.title)}</h3>
        ${q.optional ? `<span class="optional-question">${L('Optional', 'Opsional')}</span>` : ''}
        <button type="button" class="question-focus-button" data-focus="${q.id}" aria-haspopup="dialog" aria-label="${esc(L(`Focus on question ${prefix}`, `Fokus pada soal ${prefix}`))}">${L('Focus', 'Fokus')}</button></div>
      ${prompt(q)}
      <div class="coaching">
        ${q.hints.length ? `<details class="practice-disclosure" data-section="hints"><summary>${L('Hints', 'Petunjuk')}</summary>
          <ol class="hint-list">${q.hints.map((hint, i) => `<li><details data-section="hint-${i}"><summary>${L('Hint', 'Petunjuk')} ${i + 1}</summary><p>${math(label(hint))}</p></details></li>`).join('')}</ol>
        </details>` : ''}
        <details class="practice-disclosure" data-section="work"><summary>${L('Your working', 'Ruang pengerjaan')}</summary>
          <label class="sr-only" for="work-${q.id}">${L('Working for question', 'Pengerjaan soal')} ${prefix}</label>
          <textarea id="work-${q.id}" rows="3" spellcheck="false" placeholder="${L('Method, reason, then working…', 'Metode, alasan, lalu langkah hitung…')}">${esc(state.items[q.id]?.text || '')}</textarea>
          <small>${L('Saved in this browser.', 'Tersimpan di browser ini.')}</small>
        </details>
      </div>
    </article>`;
  }

  function chapterMenu() {
    return `<nav class="chapter-menu" aria-label="${L('Chapters', 'Menu bab')}">
      <h2>${L('Chapters', 'Daftar bab')}</h2>
      ${chapters.map(([number, title], index) => `<a href="#bab-${number}" data-chapter="${number}" ${index === 0 ? 'aria-current="location"' : ''}>
        <span class="menu-number">${chapterName(number)}</span><span>${label(title)}</span>
      </a>`).join('')}
    </nav>`;
  }

  function render() {
    navigation();
    main.innerHTML = `<section class="calculus-heading" id="home" aria-labelledby="page-title">
      <div class="wrap">
        <h1 id="page-title">${document.title}</h1>
        <p class="homework-count">${L(`${allQuestions.length - optionalCount} core questions · ${optionalCount} optional challenges`, `${allQuestions.length - optionalCount} soal inti · ${optionalCount} soal pengayaan opsional`)}</p>
        <p class="homework-instruction">${L('Before calculating, write down the method you would try and one reason it fits the expression.', 'Sebelum menghitung, tulis metode yang akan kamu coba dan satu alasan metode itu cocok dengan bentuk soalnya.')}</p>
      </div>
    </section>
    <div class="wrap calculus-layout">
      <aside class="calculus-sidebar">${chapterMenu()}</aside>
      <div class="chapter-list">${chapters.map(([number, title]) => `<section id="bab-${number}" class="calculus-chapter ch${number}" aria-labelledby="chapter-heading-${number}">
        <div class="chapter-heading"><div><p class="eyebrow">${chapterName(number)}</p><h2 id="chapter-heading-${number}" tabindex="-1">${label(title)}</h2></div>
          <span class="chapter-count">${questions[number].length} ${L('questions','soal')}</span>
        </div>
        <div class="chapter-questions">${questions[number].map((q, i) => questionCard(q, number, i)).join('')}</div>
      </section>`).join('')}</div>
    </div>`;
    syncChapterMenu();
  }

  function syncChapterMenu() {
    const offset = window.innerWidth <= 680 ? 145 : 84;
    let selected = chapters[0][0];
    for (const [number] of chapters) {
      if (document.getElementById(`bab-${number}`).getBoundingClientRect().top > offset) break;
      selected = number;
    }
    main.querySelectorAll('[data-chapter]').forEach(link => {
      if (link.dataset.chapter === selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function followHash() {
    const hash = location.hash.slice(1);
    if (!hash) return;
    if (hash === 'home') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const target = document.getElementById(hash);
    target?.scrollIntoView({ behavior: 'instant' });
    const heading = target?.querySelector('[tabindex="-1"]');
    if (heading) heading.focus({ preventScroll: true });
    syncChapterMenu();
  }

  function setLanguage(lang) {
    const open = [...main.querySelectorAll('[data-section][open]')].map(details => [details.closest('[data-question]').dataset.question, details.dataset.section]);
    const anchor = [...main.querySelectorAll('[data-question]')].find(element => element.getBoundingClientRect().bottom > 100);
    const anchorTop = anchor?.getBoundingClientRect().top;
    state.lang = lang;
    preserve();
    render();
    for (const [id, section] of open) {
      main.querySelector(`#soal-${id} [data-section="${section}"]`).open = true;
    }
    if (anchor && window.scrollY > 0) {
      const next = document.getElementById(anchor.id).getBoundingClientRect().top;
      window.scrollBy({ top: next - anchorTop, behavior: 'instant' });
    }
    document.querySelector(`[data-lang="${lang}"]`).focus({ preventScroll: true });
  }

  function scratch() {
    dialogTitle.textContent = L('Scratchpad', 'Area coretan');
    dialogBody.innerHTML = `<p class="muted">${L('Use a pen, finger or mouse. This shared scratchpad stays in this browser.', 'Gunakan pena, jari, atau mouse. Coretan untuk semua soal tersimpan di browser ini.')}</p>
      <canvas id="scratch-canvas" aria-label="${L('Freehand drawing area', 'Area coretan bebas')}"></canvas>
      <div class="inline-buttons">
        <button type="button" class="button compact" id="undo-ink">${L('Undo stroke', 'Urungkan coretan')}</button>
        <button type="button" class="button compact" id="clear-ink">${L('Clear drawing', 'Hapus gambar')}</button>
      </div>
      <label class="scratch-label" for="scratch-notes">${L('Typed notes', 'Catatan ketik')}</label>
      <textarea id="scratch-notes" rows="3">${esc(state.notes)}</textarea>`;
    const notes = dialogBody.querySelector('#scratch-notes');
    notes.oninput = () => { state.notes = notes.value; preserve(); };
    attachDrawing(state.ink);
  }

  function focusQuestion(q, opener) {
    const record = item(q.id);
    dialogTitle.textContent = label(q.title);
    dialog.classList.add('question-focus-dialog');
    dialogBody.innerHTML = `<div class="focused-prompt">${prompt(q)}</div>
      <div class="focus-pad">
        <div class="focus-pad-tools">
          <label id="focus-pad-label">${L('Working space', 'Area coretan')}</label>
          <div class="inline-buttons">
            <button type="button" class="button compact" id="undo-ink">${L('Undo stroke', 'Urungkan')}</button>
            <button type="button" class="button compact" id="clear-ink">${L('Clear drawing', 'Hapus semua')}</button>
          </div>
        </div>
        <canvas id="scratch-canvas" aria-labelledby="focus-pad-label"></canvas>
      </div>`;
    attachDrawing(record.ink ||= []);
    dialog.addEventListener('close', () => {
      dialog.classList.remove('question-focus-dialog');
      opener?.focus({ preventScroll: true });
    }, { once: true });
    dialog.showModal();
  }

  function attachDrawing(strokes) {
    const canvas = dialogBody.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    let active;
    let pointer;

    function redraw() {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.scale(ratio, ratio);
      ctx.strokeStyle = ctx.fillStyle = '#1d5167';
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.lineWidth = 2.3;
      for (const stroke of [...strokes, ...(active ? [active] : [])]) {
        ctx.beginPath();
        if (stroke.length === 1) {
          ctx.arc(stroke[0][0] * width, stroke[0][1] * height, 1.2, 0, 2 * Math.PI);
          ctx.fill();
        } else {
          stroke.forEach(([x,y], i) => i ? ctx.lineTo(x * width, y * height) : ctx.moveTo(x * width, y * height));
          ctx.stroke();
        }
      }
    }
    const xy = event => {
      const rect = canvas.getBoundingClientRect();
      return [(event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height];
    };
    canvas.onpointerdown = event => {
      if (active || !event.isPrimary || event.button !== 0) return;
      pointer = event.pointerId;
      canvas.setPointerCapture(pointer);
      active = [xy(event)];
      redraw();
    };
    canvas.onpointermove = event => {
      if (pointer !== event.pointerId || !active) return;
      active.push(xy(event));
      redraw();
    };
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = event => {
      if (pointer !== event.pointerId || !active) return;
      strokes.push(active);
      active = null;
      pointer = null;
      preserve();
      redraw();
    };
    dialogBody.querySelector('#undo-ink').onclick = () => { strokes.pop(); preserve(); redraw(); };
    dialogBody.querySelector('#clear-ink').onclick = () => { strokes.length = 0; preserve(); redraw(); };

    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    dialog.addEventListener('close', () => observer.disconnect(), { once: true });
  }

  function formula() {
    dialogTitle.textContent = L('Formula handbook', 'Ringkasan rumus');
    const rules = [
      [L('Tangent and normal','Garis singgung dan normal'),String.raw`⟦m_\text{tan}=f'(a)⟧, ⟦m_\text{normal}=-1/f'(a)⟧ for ⟦f'(a)\ne0⟧. A horizontal tangent has a vertical normal.`,String.raw`⟦m_\text{singgung}=f'(a)⟧, ⟦m_\text{normal}=-1/f'(a)⟧ jika ⟦f'(a)\ne0⟧. Jika gradien singgung nol, garis normal vertikal.`],
      [L('Chain, product and quotient','Aturan rantai, hasil kali, dan hasil bagi'),String.raw`⟦(g\circ f)'=(g'\circ f)f'⟧. ⟦(uv)'=u'v+uv'⟧. ⟦(u/v)'=(u'v-uv')/v^2⟧.`],
      [L('Area and volume about the x-axis','Luas dan volume putar terhadap sumbu x'),String.raw`⟦A=\int_a^b(y_\text{upper}-y_\text{lower})\,dx⟧. ⟦V=\pi\int_a^b(R^2-r^2)\,dx⟧.`,String.raw`⟦A=\int_a^b(y_\text{atas}-y_\text{bawah})\,dx⟧. ⟦V=\pi\int_a^b(R^2-r^2)\,dx⟧.`],
      [L('Reverse chain rule and integration by parts','Kebalikan aturan rantai dan integral parsial'),String.raw`⟦\int f'(x)/f(x)\,dx=\ln|f(x)|+C⟧. ⟦\int u\,dv=uv-\int v\,du⟧.`]
    ];
    dialogBody.innerHTML = `<div class="dialog-formulas">${rules.map(([title, en, id = en]) => `<details><summary>${title}</summary><p class="formula-strip">${math(L(en,id))}</p></details>`).join('')}</div>`;
  }

  function references() {
    dialogTitle.textContent = L('References', 'Rujukan materi');
    dialogBody.innerHTML = `<div class="dialog-refs">
      <a href="https://calculus-exam-studio.nyaooowz.chatgpt.site" target="_blank" rel="noopener">Latihan Soal Calculus · Bab 7–11</a>
      <a href="https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf" target="_blank" rel="noopener">Cambridge International 9709 · Syllabus</a>
    </div>`;
  }

  function progress() {
    dialogTitle.textContent = L('Questions with saved work', 'Soal dengan pengerjaan tersimpan');
    dialogBody.innerHTML = `<div class="progress-links">${chapters.map(([number, title]) => {
      const group = questions[number];
      const attempted = group.filter(q => {
        const work = state.items[q.id];
        return work?.text?.trim() || work?.ink?.length;
      }).length;
      return `<a data-dialog-link href="#bab-${number}">${chapterName(number)} · ${label(title)} <span>${attempted}/${group.length}</span></a>`;
    }).join('')}</div>`;
  }

  main.addEventListener('input', event => {
    if (!event.target.matches('textarea')) return;
    item(event.target.closest('[data-question]').dataset.question).text = event.target.value;
    preserve();
  });
  main.addEventListener('click', event => {
    const card = event.target.closest('[data-question]');
    if (!card || dialog.open) return;
    const opener = card.querySelector('[data-focus]');
    const clickedControl = event.target.closest('button, a, details, input, textarea, label');
    if (clickedControl && clickedControl !== opener) return;
    if (!clickedControl && window.getSelection()?.toString()) return;
    focusQuestion(byId.get(card.dataset.question), opener);
  });

  document.addEventListener('click', event => {
    if (event.target.closest('.skip')) {
      event.preventDefault();
      main.focus();
      main.scrollIntoView();
      return;
    }
    const dialogLink = event.target.closest('[data-dialog-link]');
    if (dialogLink) {
      dialog.close();
      if (dialogLink.hash === location.hash) followHash();
    }
    const chapterLink = event.target.closest('[data-chapter]');
    if (chapterLink?.hash === location.hash) followHash();
    const button = event.target.closest('button');
    if (!button) return;
    const { lang, dialog: dialogKind } = button.dataset;
    if (lang && lang !== state.lang) setLanguage(lang);
    if (dialogKind) {
      const openers = { formula, scratch, progress, references };
      openers[dialogKind]();
      dialog.showModal();
    }
    if (button.id === 'close-dialog') dialog.close();
  });

  let scrollScheduled = false;
  window.addEventListener('scroll', () => {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(() => { syncChapterMenu(); scrollScheduled = false; });
  }, { passive: true });
  window.addEventListener('hashchange', followHash);
  render();
  requestAnimationFrame(followHash);
})();
