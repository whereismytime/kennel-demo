/* Golden Garden — page rendering. All content lives in data.js */
(() => {
  'use strict';
  const D = window.GG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const paras = (arr) => arr.map((p) => `<p>${esc(p)}</p>`).join('');
  const lines = (s) => paras(String(s).split('\n'));
  const tick = (arr) => `<ul class="ticks">${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const T = (path, w) => `https://thb.tildacdn.net/${path.split('/')[0]}/-/resize/${w || 900}x/-/format/webp/${path.split('/').slice(1).join('/')}`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICON = {
    left: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    tg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 4.3 2.9 11.5c-1 .4-1 1.6.1 1.9l4.6 1.4 1.8 5.5c.2.7 1.1.9 1.6.4l2.6-2.4 4.8 3.5c.6.4 1.4.1 1.6-.6l3.2-15.2c.2-1-.7-1.8-1.7-1.4zM9.8 14.3l-.4 3.9-1.3-4.2 9.3-6.3-7.6 6.6z"/></svg>',
    ig: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  };
  const C = D.contacts;
  const socials = () => `
    <a class="social" href="${C.telegram}" target="_blank" rel="noopener" aria-label="Telegram">${ICON.tg}</a>
    <a class="social" href="${C.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>
    <a class="social" href="tel:${C.phone.replace(/\s/g, '')}" aria-label="Call ${esc(C.phone)}">${ICON.phone}</a>`;

  /* ---------- Shared pieces ---------- */
  function gallery(photos, alt) {
    const many = photos.length > 1;
    return `<div class="gallery"${many ? ' data-gallery' : ''}>
      <div class="gallery-track"${many ? ' tabindex="0" aria-label="' + esc(alt) + ' photos"' : ''}>${photos.map((src, i) => `<img src="${esc(src)}" alt="${esc(alt)}, photo ${i + 1}" loading="lazy" decoding="async">`).join('')}</div>
      ${many ? `<span class="gallery-count" aria-hidden="true">1 / ${photos.length}</span>
      <button class="gallery-btn gallery-prev" type="button" aria-label="Previous photo">${ICON.left}</button>
      <button class="gallery-btn gallery-next" type="button" aria-label="Next photo">${ICON.right}</button>` : ''}
    </div>`;
  }
  function initGalleries(root) {
    $$('[data-gallery]', root).forEach((g) => {
      const track = $('.gallery-track', g), count = $('.gallery-count', g), n = track.children.length;
      const go = (d) => track.scrollBy({ left: d * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
      $('.gallery-prev', g).onclick = () => go(-1);
      $('.gallery-next', g).onclick = () => go(1);
      track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
      track.addEventListener('scroll', () => { count.textContent = `${Math.round(track.scrollLeft / track.clientWidth) + 1} / ${n}`; }, { passive: true });
    });
  }
  const isFree = (k) => k.status === 'Available';
  function kittenCard(k) {
    return `<article class="kitten${isFree(k) ? '' : ' is-reserved'}">
      ${gallery(k.photos, k.name)}
      <div class="kitten-body">
        <div class="kitten-top"><h3><a href="#/kitten/${k.id}">${esc(k.name)}</a></h3><span class="status${isFree(k) ? '' : ' is-reserved'}">${esc(k.status)}</span></div>
        <div class="kitten-meta">${esc(k.sex)}, ${esc(k.breed)}</div>
        <div class="kitten-meta">Born ${esc(k.born)}</div>
        ${k.pet || k.breeding ? `<div class="kitten-prices">${k.pet ? `<span>For pet<b>${esc(k.pet)}</b></span>` : ''}${k.breeding ? `<span>For breeding<b>${esc(k.breeding)}</b></span>` : ''}</div>` : ''}
        <div class="actions">
          ${isFree(k) ? `<a class="btn btn-primary btn-sm" href="#/apply/${k.id}">Apply for ${esc(k.name)}</a>` : ''}
          <a class="btn btn-secondary btn-sm" href="#/kitten/${k.id}">Details</a>
        </div>
      </div>
    </article>`;
  }
  const parentCard = ([name, breed, photo]) => `<article class="parent"><img src="${esc(photo)}" alt="${esc(name)}" loading="lazy"><h3>${esc(name)}</h3><p>${esc(breed)}</p></article>`;
  const intro = (title, lead, crumb) => `<section class="wrap page-intro">${crumb ? `<nav class="crumbs" aria-label="Breadcrumbs"><a href="#/">Home</a><span aria-hidden="true">/</span><span>${esc(crumb)}</span></nav>` : ''}<h1>${esc(title)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</section>`;
  const applyCta = () => `<section class="wrap section"><div class="split top"><div><h2>Found your kitten?</h2></div><div><p class="lead">Leave a request about your desired gender, color, and goals for your future kitten, and we will contact you!</p><div class="actions"><a class="btn btn-primary" href="#/apply">Apply for a kitten</a><a class="btn btn-secondary" href="${C.telegram}" target="_blank" rel="noopener">Write in Telegram</a></div></div></div></section>`;

  /* ---------- Form ---------- */
  function formHTML(kitten) {
    const F = D.form;
    const opts = (name, list, type = 'radio') => `<div class="options">${list.map((v, i) => `<label class="option"><input type="${type}" name="${name}" value="${esc(v)}"${type === 'radio' && i === 0 && name === 'gender' ? '' : ''}><span>${esc(v)}</span></label>`).join('')}</div>`;
    return `<section class="apply" id="apply"><div class="narrow">
      <h2>${esc(F.title)}</h2>
      <p class="lead">${esc(F.lead)}</p>
      <form class="form" id="applyForm" novalidate>
        ${kitten ? `<div class="selected-kitten"><img src="${esc(kitten.photos[0])}" alt=""><div><span class="muted">You are applying for</span><strong>${esc(kitten.name)}</strong></div><input type="hidden" name="kitten" value="${esc(kitten.name)}"></div>` : ''}
        <div class="field"><label for="fPhone">Phone number</label><p class="hint">${esc(F.phoneHint)}</p><input class="input" id="fPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 00 000 00 00" data-required></div>
        <fieldset class="field"><legend>What gender would you like a kitten?</legend>${opts('gender', F.gender)}</fieldset>
        <fieldset class="field"><legend>What color would you like a kitten?</legend><p class="hint">${esc(F.colorHint)} <a href="#/colours">See colours</a></p>${opts('color', F.colors, 'checkbox')}</fieldset>
        <fieldset class="field"><legend>Which messenger would be convenient for you to use for communication?</legend>${opts('messenger', F.messengers)}<input class="input" style="margin-top:12px" name="contact" placeholder="Username or phone number" aria-label="Username or phone number"></fieldset>
        <fieldset class="field"><legend>Pet or breed</legend>${opts('purpose', F.purpose)}</fieldset>
        <fieldset class="field"><legend>Are you in Ukraine or abroad?</legend><p class="hint">${esc(F.locationHint)}</p>${opts('location', F.location)}</fieldset>
        <fieldset class="field"><legend>Your budget</legend><p class="hint">${esc(F.budgetHint)}</p>${opts('budget', F.budget)}</fieldset>
        <fieldset class="field"><legend>What type of coat?</legend>${opts('coat', F.coat)}</fieldset>
        <p class="form-error" id="formError" hidden>Please enter your phone number so we can contact you.</p>
        <div class="form-foot"><button class="btn btn-primary" type="submit">Send application</button><p>${esc(F.consent)}</p></div>
      </form>
      <div class="form-done" id="formDone" hidden><h3>Application sent</h3><p>This is a design preview, so nothing was sent. On the live site the application goes straight to the cattery.</p></div>
    </div></section>`;
  }
  function initForm() {
    const f = $('#applyForm');
    if (!f) return;
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const ph = f.elements.phone;
      const bad = ph.value.replace(/\D/g, '').length < 7;
      ph.setAttribute('aria-invalid', String(bad));
      $('#formError').hidden = !bad;
      if (bad) { ph.focus(); return; }
      f.hidden = true;
      $('#formDone').hidden = false;
    });
  }

  /* ---------- Pages ---------- */
  const H = D.home;
  const pages = {
    home() {
      const free = D.kittens.filter(isFree);
      return `
      <section class="wrap hero">
        <div class="hero-grid">
          <div>
            <h1>${esc(H.title)}</h1>
            <p class="lead">${esc(H.lead)}</p>
            <div class="actions"><a class="btn btn-primary" href="#/kittens">Available kittens</a><a class="btn btn-secondary" href="#/apply">Apply for a kitten</a></div>
          </div>
          <div class="hero-media">
            <img src="${esc(H.photo)}" alt="British golden chinchilla kitten" fetchpriority="high">
            <a class="hero-note" href="#/kittens"><img src="${esc(free[0].photos[0])}" alt=""><div><strong>${free.length} kittens available</strong><span>Born August 2026</span></div></a>
          </div>
        </div>
        <dl class="facts">${H.facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
      </section>

      <section class="wrap section">
        <div class="section-head"><div><h2>${esc(H.kittensTitle)}</h2><p class="lead">${esc(H.kittensLead)}</p></div><a class="link" href="#/kittens">All kittens ${ICON.arrow}</a></div>
        <div class="kitten-grid">${free.slice(0, 3).map(kittenCard).join('')}</div>
      </section>

      <section class="wrap section">
        <div class="split">
          <div class="split-media"><img src="${esc(H.welcome.photo)}" alt="British golden chinchilla cat of Golden Garden" loading="lazy"></div>
          <div class="prose"><h2>${esc(H.welcome.title)}</h2>${paras(H.welcome.text)}<div class="actions"><a class="btn btn-secondary" href="#/about-kittens">Read about kittens</a></div></div>
        </div>
        <div class="strip">${H.welcome.gallery.map((s) => `<img src="${esc(s)}" alt="Golden Garden kitten" loading="lazy">`).join('')}</div>
      </section>

      <section class="wrap section">
        <div class="section-head"><div><h2>${esc(H.ourBritish.title)}</h2><div class="lead" style="margin-top:16px">${paras(H.ourBritish.text)}</div></div><a class="link" href="#/parents">All parents ${ICON.arrow}</a></div>
        <div class="parent-row">${D.parents.slice(0, 6).map(parentCard).join('')}</div>
      </section>

      <section class="wrap section">
        <div class="section-head"><div><h2>Before you choose</h2></div></div>
        <div class="guide-grid">${H.guides.map((g) => `<a class="guide" href="#/${g.route}"><img src="${esc(g.photo)}" alt="" loading="lazy"><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p><span class="link">${esc(g.button)} ${ICON.arrow}</span></a>`).join('')}</div>
      </section>

      <section class="wrap section">
        <div class="split top">
          <div class="split-media"><img src="${esc(H.faqPhoto)}" alt="British golden chinchilla cat" loading="lazy"></div>
          <div><h2>About the breed</h2><div class="faq" style="margin-top:32px">${H.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><div class="answer">${lines(a)}</div></details>`).join('')}</div></div>
        </div>
      </section>

      ${formHTML()}`;
    },

    kittens() {
      return `${intro(D.kittensPage.title, D.kittensPage.lead)}
      <section class="wrap section" style="padding-top:48px">
        <div class="filters" role="group" aria-label="Filter kittens">
          <button class="chip" type="button" data-f="all" aria-pressed="true">All</button>
          <button class="chip" type="button" data-f="available" aria-pressed="false">Available</button>
          <button class="chip" type="button" data-f="Boy" aria-pressed="false">Boys</button>
          <button class="chip" type="button" data-f="Girl" aria-pressed="false">Girls</button>
        </div>
        <div class="kitten-grid" id="kittenGrid">${D.kittens.map(kittenCard).join('')}</div>
      </section>${applyCta()}`;
    },

    kitten(id) {
      const k = D.kittens.find((x) => x.id === id);
      if (!k) return pages.notFound();
      const [first, ...rest] = k.photos;
      const pairs = [];
      for (let i = 0; i < rest.length; i += 2) pairs.push(rest.slice(i, i + 2));
      return `<section class="wrap">
        <div class="kp">
          <div class="kp-photos">
            <img src="${esc(first)}" alt="${esc(k.name)}, photo 1">
            ${pairs.map((p, j) => `<div class="pair">${p.map((s, i) => `<img src="${esc(s)}" alt="${esc(k.name)}, photo ${j * 2 + i + 2}" loading="lazy">`).join('')}</div>`).join('')}
          </div>
          <div class="kp-info">
            <nav class="crumbs" aria-label="Breadcrumbs"><a href="#/kittens">Kittens</a><span aria-hidden="true">/</span><span>${esc(k.name)}</span></nav>
            <span class="status${isFree(k) ? '' : ' is-reserved'}">${esc(k.status)}</span>
            <h1>${esc(k.name)}</h1>
            <dl class="specs">
              <div><dt>Sex</dt><dd>${esc(k.sex)}</dd></div>
              <div><dt>Breed and colour</dt><dd>${esc(k.breed)}</dd></div>
              <div><dt>Born</dt><dd>${esc(k.born)}</dd></div>
              ${k.pet ? `<div><dt>Price for pet</dt><dd class="kp-price">${esc(k.pet)}</dd></div>` : ''}
              ${k.breeding ? `<div><dt>Price for breeding</dt><dd class="kp-price">${esc(k.breeding)}</dd></div>` : ''}
            </dl>
            <div class="actions" style="margin-top:0">
              ${isFree(k) ? `<a class="btn btn-primary" href="#/apply/${k.id}">Apply for ${esc(k.name)}</a>` : `<a class="btn btn-primary" href="#/kittens">See available kittens</a>`}
              <a class="btn btn-secondary" href="${C.telegram}" target="_blank" rel="noopener">Ask in Telegram</a>
            </div>
            <p class="muted" style="margin-top:32px;font-size:16px">Documents, delivery and the Baby Start package are described on the <a href="#/information">Information</a> page.</p>
          </div>
        </div>
      </section>
      <section class="wrap section"><div class="section-head"><div><h2>Other kittens</h2></div><a class="link" href="#/kittens">All kittens ${ICON.arrow}</a></div>
        <div class="kitten-grid">${D.kittens.filter((x) => x.id !== id && isFree(x)).slice(0, 3).map(kittenCard).join('')}</div></section>`;
    },

    parents() {
      return `${intro(D.parentsPage.title, D.parentsPage.lead)}
      <section class="wrap section" style="padding-top:64px"><div class="parent-grid">${D.parents.map(parentCard).join('')}</div></section>
      <section class="wrap section"><div class="split top"><div><h2>${esc(H.ourBritish.title)}</h2></div><div class="prose lead">${paras(H.ourBritish.text)}</div></div></section>
      ${applyCta()}`;
    },

    information() {
      const P = D.infoPage;
      return `${intro(P.title, P.lead)}
      <section class="wrap info-layout">
        <nav class="toc" aria-label="On this page">${P.sections.map((s) => `<a href="#/information/${s.id}" data-toc="${s.id}">${esc(s.title)}</a>`).join('')}</nav>
        <div>${P.sections.map((s) => `<section class="info-section" id="${s.id}">
          ${s.photo ? `<img src="${esc(s.photo)}" alt="" loading="lazy">` : ''}
          <h2>${esc(s.title)}</h2>
          <div class="prose${s.note ? ' note-card' : ''}">${paras(s.body)}${s.list ? tick(s.list) : ''}</div>
        </section>`).join('')}</div>
      </section>${applyCta()}`;
    },

    graduates() {
      return `${intro(D.graduatesPage.title, D.graduatesPage.lead)}
      <section class="wrap section" style="padding-top:64px"><div class="grad-grid">${D.graduates.map(([name, who, where, photos], i) => `<figure class="grad" style="margin:0">
        <button type="button" data-lb="${i}" aria-label="Open photos of ${esc(name)}"><img src="${esc(T(photos[0], 800))}" alt="${esc(name)}" loading="lazy">${photos.length > 1 ? `<span class="gallery-count">${photos.length} photos</span>` : ''}</button>
        <figcaption><h3>${esc(name)}</h3><p>${esc(who)}. ${esc(where)}</p></figcaption></figure>`).join('')}</div></section>
      ${applyCta()}`;
    },

    shows() {
      const S = D.showsPage;
      return `${intro(S.title, S.lead, 'Exhibitions & Health')}
      <section class="wrap section" style="padding-top:64px">${S.champions.map((c) => `<div class="champion-wrap">
        <div class="champion"><img src="${esc(c.photo)}" alt="${esc(c.name)}" loading="lazy"><img class="doc" src="${esc(c.doc)}" alt="Certificate: ${esc(c.title)}" loading="lazy"></div>
        <div class="champion-title"><h2>${esc(c.name)}</h2><span>${esc(c.title)}</span></div></div>`).join('')}</section>
      ${applyCta()}`;
    },

    'about-kittens'() {
      const A = D.aboutKittens;
      return `${intro(A.title, A.lead, 'About kittens')}
      <div class="wrap"><div class="article-hero">${A.photos.slice(0, 2).map((s) => `<img src="${esc(s)}" alt="Golden Garden kitten" loading="lazy">`).join('')}</div></div>
      <div class="narrow">${A.sections.map((s, i) => `<section class="block"><h2>${esc(s.title)}</h2>${paras(s.body)}<p class="list-title">${esc(s.listTitle)}</p>${tick(s.list)}${paras(s.after)}</section>${i === 0 ? `<blockquote class="quote">${esc(A.quote)}</blockquote>` : ''}`).join('')}</div>
      <div class="wrap"><div class="article-hero" style="margin-top:96px">${A.photos.slice(2).map((s) => `<img src="${esc(s)}" alt="Golden Garden kitten" loading="lazy">`).join('')}</div></div>
      ${guideNext('about-kittens')}`;
    },

    'boy-or-girl'() {
      const B = D.boyOrGirl;
      return `${intro(B.title, B.lead, 'Boy or girl')}
      <div class="wrap"><div class="article-hero">${B.photos.map((s) => `<img src="${esc(s)}" alt="British golden chinchilla kittens" loading="lazy">`).join('')}</div></div>
      <div class="narrow"><section class="block"><p class="lead" style="color:var(--ink)">${esc(B.intro)}</p></section></div>
      <div class="wrap"><section class="block"><h2>Nature</h2><div class="compare">${B.nature.map(([t, x]) => `<div><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}</div><p class="lead" style="margin-top:32px">${esc(B.natureNote)}</p></section>
      <section class="block"><h2>${esc(B.lookTitle)}</h2><div class="compare">${B.looks.map(([t, l]) => `<div><h3>${esc(t)}</h3>${tick(l)}</div>`).join('')}</div></section></div>
      ${guideNext('boy-or-girl')}`;
    },

    longhair() {
      const L = D.longhair;
      return `${intro(L.title, L.lead, 'Longhair')}
      <div class="wrap"><div class="article-hero">${L.photos.map((s) => `<img src="${esc(s)}" alt="British longhair golden chinchilla" loading="lazy">`).join('')}</div></div>
      <div class="narrow"><section class="block">${paras(L.body)}</section><section class="block"><h2>${esc(L.diffTitle)}</h2>${paras(L.diff)}</section></div>
      ${guideNext('longhair')}`;
    },

    colours() {
      const K = D.colours;
      return `${intro(K.title, K.lead, 'Colours')}
      <div class="wrap">${K.items.map((c) => `<section class="colour">
        <div class="colour-head"><h2>${esc(c.name)}</h2><p>${esc(c.text)}</p></div>
        <div class="colour-row" tabindex="0" aria-label="${esc(c.name)} photos">${c.photos.map((p) => `<img src="${esc(T(p, 700))}" alt="${esc(c.name)}" loading="lazy">`).join('')}</div>
      </section>`).join('')}</div>
      <div class="narrow"><section class="block">${paras(K.outro)}</section></div>
      ${guideNext('colours')}`;
    },

    apply(id) {
      const k = D.kittens.find((x) => x.id === id && isFree(x));
      return formHTML(k).replace('class="apply"', 'class="apply" style="margin-top:0"');
    },

    notFound() {
      return `${intro('Page not found', 'This page does not exist. Go back to the home page.')}<div class="wrap actions"><a class="btn btn-primary" href="#/">Home</a></div>`;
    },
  };

  function guideNext(current) {
    const list = H.guides.filter((g) => g.route !== current);
    return `<section class="wrap section"><div class="section-head"><div><h2>Read next</h2></div></div>
      <div class="guide-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))">${list.map((g) => `<a class="guide" href="#/${g.route}"><img src="${esc(g.photo)}" alt="" loading="lazy"><h3>${esc(g.title)}</h3><span class="link">${esc(g.button)} ${ICON.arrow}</span></a>`).join('')}</div></section>${applyCta()}`;
  }

  /* ---------- Footer, header ---------- */
  function renderChrome() {
    $('#logoIcon').src = D.logoIcon;
    $('#langMenu').innerHTML = D.languages.map(([code, name, url], i) => `<li><a href="${url}" ${i === 0 ? 'aria-current="true"' : 'target="_blank" rel="noopener"'}>${name}<span>${code}</span></a></li>`).join('');
    $('#mobileContacts').innerHTML = socials();
    $('#footer').innerHTML = `<div class="wrap">
      <div class="footer-top">
        <div class="footer-brand"><img src="${esc(D.logoBig)}" alt="Golden Garden cattery logo"><h2>${esc(D.footer.title)}</h2><p style="color:#CDBDB4">${esc(D.footer.tagline)}</p><div class="socials">${socials()}</div></div>
        <div><h3>With every kitten</h3><ul class="perks">${D.footer.perks.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>
        <div><h3>Pages</h3><nav class="footer-links" aria-label="Footer">
          <a href="#/kittens">Available kittens</a><a href="#/parents">Parents</a><a href="#/information">Information</a><a href="#/graduates">Graduates</a><a href="#/shows">Exhibitions &amp; Health</a><a href="#/about-kittens">About kittens</a><a href="#/boy-or-girl">Boy or girl</a><a href="#/longhair">Longhair</a><a href="#/colours">Colours</a><a href="#/apply">Apply for a kitten</a></nav></div>
      </div>
      <div class="footer-bottom"><span>${esc(D.brand)}, ${esc(C.city)}</span><a href="tel:${C.phone.replace(/\s/g, '')}">${esc(C.phone)}</a></div>
    </div>`;
  }

  /* ---------- Router ---------- */
  const main = $('#main');
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const [name = 'home', arg] = parts;
    const fn = pages[name] || pages.notFound;
    main.innerHTML = fn(arg);
    document.title = (name === 'home' ? 'Golden Garden — British Golden Chinchilla cattery' : `${$('h1, h2', main)?.textContent || 'Golden Garden'} — Golden Garden`);
    $$('[data-nav]').forEach((a) => a.toggleAttribute('aria-current', a.dataset.nav === name || (name === 'kitten' && a.dataset.nav === 'kittens')));
    $$('[data-nav][aria-current]').forEach((a) => a.setAttribute('aria-current', 'page'));
    initGalleries(main);
    initForm();
    if (name === 'kittens') initFilters();
    if (name === 'information') initToc(arg);
    closeMenu();
    if (!(name === 'information' && arg)) window.scrollTo(0, 0);
  }
  function initFilters() {
    $$('.chip').forEach((c) => c.addEventListener('click', () => {
      $$('.chip').forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
      const f = c.dataset.f;
      const list = D.kittens.filter((k) => f === 'all' || (f === 'available' ? isFree(k) : k.sex === f));
      $('#kittenGrid').innerHTML = list.map(kittenCard).join('');
      initGalleries($('#kittenGrid'));
    }));
  }
  function initToc(target) {
    if (target) { const el = document.getElementById(target); if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })); }
    const links = $$('[data-toc]');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.dataset.toc === e.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
    $$('.info-section').forEach((s) => io.observe(s));
  }

  /* ---------- Menus, lightbox ---------- */
  const burger = $('.burger'), menu = $('#mobileMenu');
  function closeMenu() { menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  burger.addEventListener('click', () => { const open = menu.hidden; menu.hidden = !open; burger.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; });
  const langBtn = $('.lang-btn'), langMenu = $('#langMenu');
  langBtn.addEventListener('click', (e) => { e.stopPropagation(); langMenu.hidden = !langMenu.hidden; langBtn.setAttribute('aria-expanded', String(!langMenu.hidden)); });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.lang')) { langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); }
    const lb = e.target.closest('[data-lb]');
    if (lb) {
      const [name, who, where, photos] = D.graduates[Number(lb.dataset.lb)];
      $('#lbTrack').innerHTML = photos.map((p, i) => `<img src="${esc(T(p, 1600))}" alt="${esc(name)}, photo ${i + 1}">`).join('');
      $('#lbCap').textContent = `${name}. ${where}`;
      $('#lightbox').showModal();
    }
    if (e.target.closest('[data-lb-close]')) $('#lightbox').close();
  });
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') e.target.close(); });
  window.addEventListener('scroll', () => $('#header').classList.toggle('is-scrolled', scrollY > 8), { passive: true });
  window.addEventListener('hashchange', route);

  renderChrome();
  route();
})();
