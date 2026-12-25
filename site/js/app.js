/* Логіка сайту. Контент — у js/data.js, тексти інтерфейсу — у js/i18n.js */
(() => {
  'use strict';
  const S = window.SITE || {};
  const K = S.kennel || {};
  const C = S.contacts || {};
  const DICT = window.I18N || {};
  const API = '/api';
  const LANGS = ['uk', 'en'];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Мова ----------
     1) ?lang=en в адресі  2) вибір користувача  3) мова браузера  4) інакше англійська */
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* приватний режим */ } } };
  function detectLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(q)) return q;
    const saved = store.get('lang');
    if (LANGS.includes(saved)) return saved;
    for (const l of navigator.languages || [navigator.language || '']) {
      const p = String(l).slice(0, 2).toLowerCase();
      if (p === 'uk' || p === 'ru' || p === 'be') return 'uk';
      if (p === 'en') return 'en';
    }
    return 'en';
  }
  let lang = detectLang();
  const t = (key) => (DICT[lang] || {})[key] ?? (DICT.uk || {})[key] ?? key;
  const fill = (s, vars) => String(s).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  const L = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] ?? v.uk ?? '') : (v ?? ''));
  const locale = () => (lang === 'uk' ? 'uk-UA' : 'en-GB');

  const breeds = S.breeds || [];
  const B = Object.fromEntries(breeds.map((b) => [b.id, b]));
  const puppies = S.puppies || [];
  const isFree = (p) => p.status !== 'reserved';

  /* ---------- Форматування ---------- */
  function plural(n, forms) {
    if (forms.length === 2) return n === 1 ? forms[0] : forms[1];
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return forms[2];
    if (b > 1 && b < 5) return forms[1];
    if (b === 1) return forms[0];
    return forms[2];
  }
  const count = (n, key) => `${n} ${plural(n, t(key))}`;
  const parseDate = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  const today = () => { const x = new Date(); return new Date(x.getFullYear(), x.getMonth(), x.getDate()); };
  const fmtDay = (s) => new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long' }).format(parseDate(s));
  const money = (n) => (lang === 'uk' ? `${new Intl.NumberFormat('uk-UA').format(n)}\u00A0₪` : `₪${new Intl.NumberFormat('en-GB').format(n)}`);
  const bySex = (sex, arr) => (sex === 'female' ? arr[1] : arr[0]);
  function age(s) {
    const days = Math.floor((today() - parseDate(s)) / 864e5);
    if (days < 0) return '';
    if (days < 91) return count(Math.max(1, Math.floor(days / 7)), 'week');
    return count(Math.floor(days / 30.4), 'month');
  }
  const isReady = (p) => p.readyFrom && parseDate(p.readyFrom) <= today();
  const readyText = (p) => (isReady(p) ? bySex(p.sex, t('readyNow')) : fill(t('readyFrom'), { d: fmtDay(p.readyFrom) }));
  const kName = () => L(K.name);

  /* ---------- Посилання на месенджери ---------- */
  const handle = (v) => String(v || '').replace(/^@/, '');
  const waLink = (text) => `https://wa.me/${String(C.whatsapp || '').replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
  const tgLink = () => `https://t.me/${handle(C.telegram)}`;
  const igLink = () => `https://instagram.com/${handle(C.instagram)}`;
  const hello = () => fill(t('waHello'), { k: kName() });

  /* ---------- Карусель фото ---------- */
  const ICON_L = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
  const ICON_R = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  function carousel(photos, alt, tagHtml) {
    const many = photos.length > 1;
    const imgs = photos.map((src, i) => `<img src="${esc(src)}" alt="${esc(alt)}, ${t('photo')} ${i + 1}" loading="lazy" decoding="async">`).join('');
    return `<div class="carousel"${many ? ' data-carousel' : ''}>
      <div class="car-track"${many ? ` tabindex="0" role="region" aria-label="${esc(fill(t('photosOf'), { n: alt }))}"` : ''}>${imgs}</div>
      ${tagHtml || ''}
      ${many ? `<button class="car-btn car-prev" type="button" aria-label="${t('prevPhoto')}">${ICON_L}</button><button class="car-btn car-next" type="button" aria-label="${t('nextPhoto')}">${ICON_R}</button>
      <div class="car-dots" aria-hidden="true">${photos.map((_, i) => `<span${i ? '' : ' class="on"'}></span>`).join('')}</div>` : ''}
    </div>`;
  }
  function initCarousels(root) {
    $$('[data-carousel]', root).forEach((c) => {
      if (c.dataset.ready) return;
      c.dataset.ready = '1';
      const track = $('.car-track', c), dots = $$('.car-dots span', c);
      const go = (d) => track.scrollBy({ left: d * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
      $('.car-prev', c).addEventListener('click', () => go(-1));
      $('.car-next', c).addEventListener('click', () => go(1));
      track.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } });
      let raf = 0;
      track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const i = Math.round(track.scrollLeft / track.clientWidth); dots.forEach((d, j) => d.classList.toggle('on', i === j)); }); }, { passive: true });
    });
  }

  /* ---------- Картка цуценяти ---------- */
  function puppyCard(p) {
    const b = B[p.breed] || {};
    const reserved = !isFree(p);
    const title = `${L(p.name)}, ${bySex(p.sex, t('sex'))}`;
    const tag = `<span class="tag" style="--c:${b.color}">${esc(L(b.short))}</span>`;
    return `<article class="puppy${reserved ? ' is-reserved' : ''}" style="--c:${b.color}">
      ${carousel(p.photos || [], `${L(b.short)} ${L(p.name)}`, tag)}
      <div class="puppy-body">
        <strong>${esc(title)}</strong>
        <span class="meta">${esc(age(p.birthDate))}, ${esc(L(p.color))}</span>
        <span class="${reserved ? 'meta' : 'ready'}">${esc(reserved ? bySex(p.sex, t('reserved')) : readyText(p))}</span>
        <span class="price">${reserved ? '' : money(p.price)}</span>
      </div>
      ${reserved
        ? `<button class="btn btn-outline btn-block" type="button" data-wait="${esc(p.breed)}">${t('joinWait')}</button>`
        : `<button class="btn btn-light btn-block" type="button" data-book="${esc(p.id)}">${t('book')}</button>`}
    </article>`;
  }

  /* ---------- Статичні тексти сторінки ---------- */
  function renderStatic() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-label]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nLabel)));
    $$('[data-bind]').forEach((el) => { el.textContent = L(K[el.dataset.bind]); });
    $('#heroText').textContent = fill(t('heroText'), { place: L(K.place) });
    const ids = ['puppies', 'breeds', 'quiz', 'how', 'faq'];
    $('#nav').innerHTML = t('nav').map((label, i) => `<a href="#${ids[i]}">${esc(label)}</a>`).join('');
    $('#stats').innerHTML = t('stats').map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
    $('#docs').innerHTML = t('docs').map(([a, b]) => `<div><strong>${esc(a)}</strong><span>${esc(b)}</span></div>`).join('');
    const colors = ['#E8955A', '#86C0DB', '#B5A3E3', '#E8668A', '#EDBE45'];
    $('#steps').innerHTML = t('steps').map(([a, b], i) => `<li style="--c:${colors[i % 5]}"><b>${i + 1}</b><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join('');
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    setTitle();
    $('meta[name="description"]').setAttribute('content', t('metaDesc'));
  }
  const setTitle = (prefix) => { document.title = prefix ? `${prefix} — ${kName()}` : `${kName()} — ${t('titleTail')}`; };

  /* ---------- Головна ---------- */
  function renderTop() {
    $('#demoNote').hidden = !K.demo;
    $('#heroImg').src = K.heroPhoto || '';
    $('#heroImg').alt = L(B.poodle?.name);
    const hp = puppies.find((p) => p.id === K.heroPuppy && isFree(p)) || puppies.find(isFree);
    const card = $('#heroCard');
    if (hp) {
      const b = B[hp.breed] || {};
      card.innerHTML = `<small>${esc(bySex(hp.sex, t('freeNow')))}</small><strong>${esc(L(b.short))}, ${esc(L(hp.name))}</strong><span>${esc(age(hp.birthDate))}, ${money(hp.price)}</span>`;
      card.dataset.book = hp.id;
    } else card.hidden = true;
    ['#headerWa', '#heroWa', '#fab'].forEach((s) => ($(s).href = waLink(hello())));
    $('#channelLink').href = `https://t.me/${handle(C.telegramChannel)}`;
  }

  function breedCard(b, withFoot) {
    const n = puppies.filter((p) => p.breed === b.id && isFree(p)).length;
    return `<button class="breed" type="button" data-breed="${b.id}" style="--c:${b.color};--t:${b.tint}">
      <img src="${esc(b.photo)}" alt="${esc(L(b.name))}" loading="lazy" style="object-position:${b.pos || '50% 50%'}">
      <strong>${esc(L(b.short))}</strong><span>${esc(L(b.lead))}</span>
      ${withFoot ? `<span class="breed-foot"><span>${t('from')} ${money(b.priceFrom)}</span><span>${n ? count(n, 'puppyWord') : t('waitShort')}</span></span>` : ''}
    </button>`;
  }
  function renderBreeds() { $('#breedGrid').innerHTML = breeds.map((b) => breedCard(b, true)).join(''); }

  const filter = { breed: 'all', sex: 'all', ready: false };
  function renderFilters() {
    const chip = (key, val, label, dot) => `<button class="chip" type="button" data-f="${key}" data-v="${val}" aria-pressed="${filter[key] === val}">${dot ? `<i style="--c:${dot}"></i>` : ''}${esc(label)}</button>`;
    $('#filters').innerHTML =
      chip('breed', 'all', t('allBreeds')) + breeds.map((b) => chip('breed', b.id, L(b.short), b.color)).join('') +
      '<span class="chip-sep" aria-hidden="true"></span>' +
      chip('sex', 'all', t('all')) + chip('sex', 'male', t('boys')) + chip('sex', 'female', t('girls')) +
      `<button class="chip" type="button" data-f="ready" aria-pressed="${filter.ready}">${t('readyChip')}</button>`;
  }
  function renderPuppies() {
    const list = puppies
      .filter((p) => (filter.breed === 'all' || p.breed === filter.breed) && (filter.sex === 'all' || p.sex === filter.sex) && (!filter.ready || (isReady(p) && isFree(p))))
      .sort((a, b) => !isFree(a) - !isFree(b));
    $('#puppyGrid').innerHTML = list.map(puppyCard).join('');
    $('#puppyEmpty').hidden = list.length > 0;
    $('#puppiesLead').textContent = fill(t('puppiesLead'), { n: count(puppies.filter(isFree).length, 'puppyWord') });
    initCarousels($('#puppyGrid'));
  }
  $('#filters').addEventListener('click', (e) => {
    const c = e.target.closest('[data-f]');
    if (!c) return;
    if (c.dataset.f === 'ready') filter.ready = !filter.ready;
    else filter[c.dataset.f] = c.dataset.v;
    renderFilters();
    renderPuppies();
  });
  function showBreedPuppies(id) {
    filter.breed = id; filter.sex = 'all'; filter.ready = false;
    renderFilters(); renderPuppies();
    $('#puppies').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  function renderGrowth() {
    const g = S.growth || {};
    $('#growPuppy').src = g.puppy || '';
    $('#growAdult').src = g.adult || '';
    $('#growPuppy').alt = t('puppyLabel');
    $('#growAdult').alt = t('adultLabel');
    $('#growthNote').textContent = L(g.note);
  }
  const range = $('#compareRange');
  const setCompare = () => { const v = range.value; $('#compareTop').style.clipPath = `inset(0 ${100 - v}% 0 0)`; $('#compareLine').style.left = `${v}%`; };
  range.addEventListener('input', setCompare);

  /* ---------- Квіз ---------- */
  const quiz = { i: 0, score: {} };
  function renderQuiz() {
    const Q = S.quiz || [];
    const box = $('#quizCard');
    if (quiz.i < Q.length) {
      const q = Q[quiz.i];
      const pct = (quiz.i / Q.length) * 100;
      box.innerHTML = `<div class="quiz-progress"><span>${fill(t('quizQ'), { n: quiz.i + 1, t: Q.length })}</span><span>${Math.round(pct)}%</span></div>
        <div class="quiz-bar"><i style="width:${pct}%"></i></div>
        <p class="quiz-q">${esc(L(q.q))}</p>
        <div class="quiz-opts">${q.a.map((a, j) => `<button class="quiz-opt" type="button" data-answer="${j}">${esc(L(a[0]))}</button>`).join('')}</div>`;
      return;
    }
    const ranked = breeds.map((b) => [b, quiz.score[b.id] || 0]).sort((a, b) => b[1] - a[1]);
    const best = ranked[0][0], second = ranked[1][0];
    const n = puppies.filter((p) => p.breed === best.id && isFree(p)).length;
    box.innerHTML = `<div class="quiz-progress"><span>${t('done')}</span><span>100%</span></div>
      <div class="quiz-bar"><i style="width:100%"></i></div>
      <div class="quiz-result">
        <img src="${esc(best.photo)}" alt="${esc(L(best.name))}" style="object-position:${best.pos || '50% 50%'}">
        <div class="quiz-result-text">
          <p class="quiz-q">${esc(fill(t('quizResult'), { b: L(best.name) }))}</p>
          <p class="quiz-note">${esc(fill(t('quizAlso'), { lead: L(best.lead), b: L(second.short) }))}</p>
          <div class="row">
            <button class="btn btn-pink" type="button" data-breed="${best.id}">${t('aboutBreed')}</button>
            <button class="btn btn-dark" type="button" data-show="${best.id}">${n ? fill(t('puppiesN'), { n }) : t('waitlist')}</button>
          </div>
          <button class="quiz-again" type="button" data-quiz-reset>${t('again')}</button>
        </div>
      </div>`;
  }
  $('#quizCard').addEventListener('click', (e) => {
    const a = e.target.closest('[data-answer]');
    if (a) {
      const q = S.quiz[quiz.i];
      Object.entries(q.a[Number(a.dataset.answer)][1]).forEach(([k, v]) => (quiz.score[k] = (quiz.score[k] || 0) + v));
      quiz.i += 1;
      renderQuiz();
      return;
    }
    if (e.target.closest('[data-quiz-reset]')) { quiz.i = 0; quiz.score = {}; renderQuiz(); }
    const show = e.target.closest('[data-show]');
    if (show) {
      const id = show.dataset.show;
      if (puppies.some((p) => p.breed === id && isFree(p))) showBreedPuppies(id);
      else openForm({ kind: 'waitlist', breed: id });
    }
  });

  /* ---------- Інші блоки ---------- */
  function renderRest() {
    $('#liveImg').src = S.liveVideoPhoto || '';
    $('#liveImg').alt = L(B.spitz?.name);
    $('#deliveryText').textContent = L(S.delivery);
    $('#parentsGrid').innerHTML = (S.parents || []).map((p) => {
      const b = B[p.breed] || {};
      return `<article class="parent" style="--c:${b.color}"><img src="${esc(p.photo)}" alt="${esc(L(p.name))}, ${esc(L(b.short))}" loading="lazy">
        <div class="parent-text"><strong>${esc(L(p.name))}</strong><span>${esc(L(b.short))}, ${bySex(p.sex, t('parentSex'))}, ${esc(L(p.color))}</span>
        ${p.pedigree ? `<a class="doc" href="${esc(p.pedigree)}" target="_blank" rel="noopener">${t('pedigreeLink')}</a>` : `<span class="doc">${t('pedigreeAsk')}</span>`}</div></article>`;
    }).join('');
    const grads = S.graduates || [];
    const countries = [...new Set(grads.map((g) => L(g.country)))];
    $('#gradLead').textContent = countries.length ? fill(t('gradLead'), { n: count(countries.length, 'countryWord'), list: countries.join(', ') }) : '';
    $('#gradGrid').innerHTML = grads.map((g, i) => {
      const b = B[g.breed] || {};
      return `<figure class="grad"><button type="button" data-lb="${i}" aria-label="${esc(t('openPhoto'))}: ${esc(L(g.name))}"><img src="${esc(g.photo)}" alt="${esc(L(b.short))} ${esc(L(g.name))}" loading="lazy"></button><figcaption>${esc(L(g.name))}<span>${esc(L(b.short))}, ${esc(L(g.country))}</span></figcaption></figure>`;
    }).join('');
    $('#faqList').innerHTML = L(S.faq).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
    $('#ctaLinks').innerHTML = `<a class="btn btn-dark btn-lg" href="${esc(waLink(hello()))}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn btn-light btn-lg" href="${esc(tgLink())}" target="_blank" rel="noopener">Telegram</a>
      <a class="btn btn-light btn-lg" href="${esc(igLink())}" target="_blank" rel="noopener">Instagram</a>`;
    $('#footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(kName())}, ${esc(L(K.tagline))} ${esc(L(K.place))}</span><span>${esc(C.phone || '')}</span>`;
    const [mParents, mGrads, mWa] = t('menuMore');
    $('#menuList').innerHTML = $$('#nav a').map((a) => `<a href="${a.getAttribute('href')}">${esc(a.textContent)}</a>`).join('') +
      `<a href="#parents">${esc(mParents)}</a><a href="#graduates">${esc(mGrads)}</a><a href="${esc(waLink(hello()))}" target="_blank" rel="noopener">${esc(mWa)}</a>`;
    $('#breedSelect').innerHTML = `<option value="">${t('undecided')}</option>` + breeds.map((b) => `<option value="${b.id}">${esc(L(b.name))}</option>`).join('');
  }

  /* ---------- Вікна ---------- */
  function openDlg(d) {
    clearTimeout(d._t);
    if (!d.open) d.showModal();
    void d.offsetWidth;
    d.classList.add('is-open');
  }
  function closeDlg(d, instant) {
    if (!d.open) return;
    d.classList.remove('is-open');
    if (instant || reduce) return d.close();
    d._t = setTimeout(() => d.open && d.close(), 300);
  }
  $$('dialog').forEach((d) => {
    d.addEventListener('cancel', (e) => { e.preventDefault(); d.id === 'breedPage' ? closeBreed() : closeDlg(d); });
    d.addEventListener('click', (e) => {
      if (d.id !== 'breedPage' && (e.target === d || e.target.closest('[data-close]'))) closeDlg(d);
    });
  });
  $('#menu').addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    closeDlg($('#menu'), true);
    const el = document.querySelector(a.getAttribute('href'));
    if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Сторінка породи (адреса #breed-...) ---------- */
  const langSwitch = () => `<div class="lang-switch" role="group" aria-label="${esc(t('langLabel'))}">${LANGS.map((l) => `<button type="button" data-lang="${l}" aria-pressed="${l === lang}">${DICT[l].langName}</button>`).join('')}</div>`;
  let openedByClick = false;
  function renderBreedPage(b) {
    const list = puppies.filter((p) => p.breed === b.id).sort((x, y) => !isFree(x) - !isFree(y));
    const others = breeds.filter((x) => x.id !== b.id);
    $('#bpInner').innerHTML = `
      <div class="bp-bar wrap"><button class="bp-back" type="button" data-bp-close>${ICON_L}${t('back')}</button><div class="topbar-actions">${langSwitch()}<a class="btn btn-light btn-sm" href="${esc(waLink(fill(t('waBreed'), { b: L(b.name) })))}" target="_blank" rel="noopener">WhatsApp</a></div></div>
      <div class="wrap" style="--c:${b.color}">
        <div class="bp-hero">
          <img src="${esc(b.photo)}" alt="${esc(L(b.name))}" style="object-position:${b.pos || '50% 50%'}">
          <div class="bp-copy">
            <h1 id="bpTitle">${esc(L(b.name))}</h1>
            <p>${esc(L(b.about))}</p>
            <div class="bp-price">${t('from')} ${money(b.priceFrom)}</div>
            <div class="hero-actions">
              ${list.some(isFree) ? `<button class="btn btn-pink btn-lg" type="button" data-bp-scroll>${t('breedPuppiesBtn')}</button>` : ''}
              <button class="btn btn-outline btn-lg" type="button" data-wait="${b.id}">${t('waitlist')}</button>
            </div>
          </div>
        </div>
        <div class="bp-grid">
          <dl class="facts">${L(b.facts).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
          <div class="traits">${L(b.traits).map(([k, v, x]) => `<div><div class="trait-top"><span>${esc(k)}</span><span>${esc(x)}</span></div><div class="trait-bar"><i style="width:${v}%"></i></div></div>`).join('')}</div>
        </div>
        <section class="bp-section" id="bpPuppies">
          <h2>${list.length ? t('ofBreed') : t('noneNow')}</h2>
          ${list.length ? `<div class="puppy-grid">${list.map(puppyCard).join('')}</div>` : `<p class="lead">${t('noneLead')}</p>`}
        </section>
        <section class="bp-section">
          <h2>${t('otherBreeds')}</h2>
          <div class="breed-grid">${others.map((o) => breedCard(o, false)).join('')}</div>
        </section>
      </div>`;
    initCarousels($('#bpInner'));
  }
  function route() {
    const m = location.hash.match(/^#breed-([a-z]+)$/);
    const page = $('#breedPage');
    if (m && B[m[1]]) {
      renderBreedPage(B[m[1]]);
      openDlg(page);
      page.scrollTop = 0;
      setTitle(L(B[m[1]].name));
    } else if (page.open) {
      closeDlg(page);
      setTitle();
    }
  }
  function openBreed(id) { openedByClick = true; location.hash = `breed-${id}`; }
  function closeBreed() {
    if (openedByClick) { openedByClick = false; history.back(); }
    else { history.replaceState(null, '', location.pathname + location.search); route(); }
  }
  window.addEventListener('hashchange', route);
  $('#breedPage').addEventListener('click', (e) => {
    if (e.target.closest('[data-bp-close]')) closeBreed();
    if (e.target.closest('[data-bp-scroll]')) $('#bpPuppies').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Форми: бронь і лист очікування ---------- */
  const form = $('#leadForm');
  let formState = null;
  function fillFormTexts() {
    if (!formState) return;
    const { kind, puppy } = formState;
    const p = puppies.find((x) => x.id === puppy);
    if (kind === 'booking' && p) {
      const b = B[p.breed] || {};
      $('#fsTitle').textContent = fill(t('bookTitle'), { n: L(p.name) });
      $('#fsSub').textContent = `${L(b.short)}, ${bySex(p.sex, t('sex'))}, ${age(p.birthDate)}, ${money(p.price)}`;
      $('#formSubmit').textContent = t('sendBook');
    } else {
      $('#fsTitle').textContent = t('waitTitle');
      $('#fsSub').textContent = t('waitSub');
      $('#formSubmit').textContent = t('joinWait');
    }
  }
  function openForm({ kind, puppy, breed }) {
    form.reset();
    $$('[aria-invalid]', form).forEach((el) => el.removeAttribute('aria-invalid'));
    $('#formError').hidden = true;
    form.hidden = false;
    $('#formDone').hidden = true;
    form.elements.kind.value = kind;
    form.elements.lang.value = lang;
    const p = puppies.find((x) => x.id === puppy);
    formState = { kind: kind === 'booking' && p ? 'booking' : 'waitlist', puppy };
    if (formState.kind === 'booking') {
      // Заводчиці в Telegram завжди йде український опис цуценяти
      const b = B[p.breed] || {};
      form.elements.puppy.value = `${p.name.uk || L(p.name)} — ${b.name.uk || L(b.name)}, ${bySex(p.sex, DICT.uk.sex)}, ${p.color.uk || L(p.color)}, ${p.price} ₪`;
      $('#breedField').hidden = true;
    } else {
      form.elements.puppy.value = '';
      $('#breedField').hidden = false;
      $('#breedSelect').value = breed || '';
    }
    fillFormTexts();
    openDlg($('#formSheet'));
  }
  function validate() {
    let first = null;
    $$('[data-required]', form).forEach((el) => {
      const v = el.value.trim();
      const bad = !v || (el.hasAttribute('data-phone') && v.replace(/\D/g, '').length < 7);
      if (bad) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      if (bad && !first) first = el;
    });
    if (first) { first.focus(); $('#formError').textContent = t('formErr'); $('#formError').hidden = false; }
    else $('#formError').hidden = true;
    return !first;
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    const btn = $('#formSubmit'), label = btn.textContent;
    btn.disabled = true; btn.textContent = t('sending');
    try {
      if (K.demo) await new Promise((r) => setTimeout(r, 700));
      else {
        const url = data.kind === 'booking' ? `${API}/booking` : `${API}/request`;
        const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.ok) throw new Error(json.error || res.status);
      }
      form.hidden = true;
      $('#doneTitle').textContent = data.kind === 'booking' ? t('doneBook') : t('doneWait');
      $('#doneText').textContent = K.demo ? t('demoDone') : fill(t('realDone'), { p: data.phone });
      $('#formDone').hidden = false;
    } catch (err) {
      $('#formError').innerHTML = `${esc(t('failed'))} <a href="${esc(waLink(t('waBook')))}" target="_blank" rel="noopener">${esc(t('failedLink'))}</a>.`;
      $('#formError').hidden = false;
    } finally { btn.disabled = false; btn.textContent = label; }
  });

  /* ---------- Кліки по всій сторінці ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target;
    const lg = el.closest('[data-lang]');
    if (lg) return setLang(lg.dataset.lang);
    const br = el.closest('[data-breed]');
    if (br) return openBreed(br.dataset.breed);
    const bk = el.closest('[data-book]');
    if (bk) return openForm({ kind: 'booking', puppy: bk.dataset.book });
    const wt = el.closest('[data-wait]');
    if (wt) return openForm({ kind: 'waitlist', breed: wt.dataset.wait });
    if (el.closest('[data-open-request]')) return openForm({ kind: 'waitlist', breed: filter.breed === 'all' ? '' : filter.breed });
    const op = el.closest('[data-open]');
    if (op) return openDlg(document.getElementById(op.dataset.open));
    const lb = el.closest('[data-lb]');
    if (lb) {
      const g = S.graduates[Number(lb.dataset.lb)], b = B[g.breed] || {};
      $('#lbImg').src = g.photo.replace(/w=\d+&h=\d+/, 'w=1400');
      $('#lbImg').alt = `${L(b.short)} ${L(g.name)}`;
      $('#lbCap').textContent = `${L(g.name)}, ${L(b.short)}, ${L(g.country)}`;
      openDlg($('#lightbox'));
    }
  });

  const topbar = $('#topbar');
  window.addEventListener('scroll', () => topbar.classList.toggle('is-scrolled', window.scrollY > 8), { passive: true });

  /* ---------- Перемикання мови ---------- */
  function renderAll() {
    renderStatic();
    renderTop();
    renderBreeds();
    renderFilters();
    renderPuppies();
    renderGrowth();
    renderQuiz();
    renderRest();
  }
  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    store.set('lang', lang);
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) { url.searchParams.set('lang', lang); history.replaceState(history.state, '', url); }
    renderAll();
    if ($('#breedPage').open) route();
    if ($('#formSheet').open) fillFormTexts();
  }

  /* ---------- Запуск ---------- */
  renderAll();
  setCompare();
  route();
})();
