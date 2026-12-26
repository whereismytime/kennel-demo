/* Golden Garden — layout. All content lives in data.js */
(() => {
  'use strict';
  const D = window.GG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const paras = (arr) => (Array.isArray(arr) ? arr : [arr]).map((p) => `<p>${esc(p)}</p>`).join('');
  const ticks = (arr) => `<ul class="ticks">${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn = ([label, route], cls = 'btn-primary') => `<a class="btn ${cls}" href="#/${route}">${esc(label)}</a>`;
  const img = (src, alt, extra = '') => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;

  const ICON = {
    left: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    tg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 4.3 2.9 11.5c-1 .4-1 1.6.1 1.9l4.6 1.4 1.8 5.5c.2.7 1.1.9 1.6.4l2.6-2.4 4.8 3.5c.6.4 1.4.1 1.6-.6l3.2-15.2c.2-1-.7-1.8-1.7-1.4zM9.8 14.3l-.4 3.9-1.3-4.2 9.3-6.3-7.6 6.6z"/></svg>',
    ig: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    chat: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"/><path d="M8 10h8M8 13h5"/></svg>',
    close: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  };
  const H = D.header;
  const tel = 'tel:' + H.phone.replace(/\s/g, '');
  const socials = (cls = 'social') => `
    <a class="${cls}" href="${esc(H.socials.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>
    <a class="${cls}" href="${tel}" aria-label="Call ${esc(H.phone)}">${ICON.phone}</a>
    <a class="${cls}" href="${esc(H.socials.telegram)}" target="_blank" rel="noopener" aria-label="Telegram">${ICON.tg}</a>`;

  /* Photo row: swipe, arrows, counter */
  function gallery(photos, alt, ratio = '4 / 5') {
    const many = photos.length > 1;
    return `<div class="gallery"${many ? ' data-gallery' : ''} style="--ratio:${ratio}">
      <div class="gallery-track"${many ? ` tabindex="0" aria-label="${esc(alt)}: photos"` : ''}>${photos.map((s, i) => img(s, `${alt}, photo ${i + 1}`)).join('')}</div>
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
  const intro = (o) => `<section class="wrap page-intro">${o.kicker ? `<p class="kicker">${esc(o.kicker)}</p>` : ''}<h1${/^[a-z]|^[A-Z]{3,} /.test(o.title) ? ' class="fix-case"' : ''}>${esc(o.title)}</h1>${o.text ? `<p class="lead">${esc(o.text)}</p>` : ''}</section>`;

  /* ---------- Application form ---------- */
  function formHTML() {
    const F = D.form;
    const field = (f, i) => {
      const id = `f${i}`;
      if (f.type === 'phone') return `<div class="field"><label for="${id}">${esc(f.title)}</label><p class="hint">${esc(f.hint)}</p><input class="input" id="${id}" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="${esc(f.placeholder)}" data-required></div>`;
      const type = f.type === 'check' ? 'checkbox' : 'radio';
      const opts = `<div class="options">${f.options.map((o) => `<label class="option"><input type="${type}" name="${f.name}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div>`;
      return `<fieldset class="field"><legend>${esc(f.title)}</legend>${f.hint ? `<p class="hint">${esc(f.hint)}</p>` : ''}${opts}
        ${f.other ? `<input class="input input-other" name="${f.name}-other" placeholder="${esc(f.other)}" aria-label="${esc(f.other)}">` : ''}
        ${f.note ? `<p class="hint after">${esc(f.note)}</p>` : ''}
        ${f.placeholder ? `<input class="input input-other" name="${f.name}-contact" placeholder="${esc(f.placeholder)}" aria-label="${esc(f.placeholder)}">` : ''}</fieldset>`;
    };
    return `<section class="apply" id="apply"><div class="narrow">
      <h2>${esc(F.title)}</h2>
      <p class="lead">${esc(F.text)}</p>
      <form class="form" id="applyForm" novalidate>
        ${F.fields.map(field).join('')}
        <p class="form-error" id="formError" hidden>${esc(F.fields[0].title)}</p>
        <div class="form-foot"><button class="btn btn-primary" type="submit">${esc(F.button)}</button><p>${esc(F.consent)}</p></div>
      </form>
      <div class="form-done" id="formDone" hidden><p>Design preview: the form does not send. On the live site keep the Tilda form settings.</p></div>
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
  const pages = {
    home() {
      const M = D.home, K = M.kittens;
      return `
      <section class="wrap hero">
        <div class="hero-grid">
          <div class="hero-copy"><h1>${esc(M.hero.title)}</h1><p class="lead">${esc(M.hero.text)}</p><div class="actions">${btn(M.hero.button)}</div></div>
          <div class="hero-media"><img src="${esc(M.hero.photo)}" alt="British golden chinchilla kitten" fetchpriority="high"></div>
        </div>
      </section>

      <section class="wrap section">
        <div class="center-head"><h2>${esc(K.title)}</h2><p class="lead">${esc(K.text)}</p></div>
        <div class="mosaic">${K.photos.map((s, i) => img(s, `Golden Garden kittens, photo ${i + 1}`)).join('')}</div>
        <div class="actions center">${btn(K.button, 'btn-secondary')}</div>
      </section>

      <section class="wrap section">
        <div class="split">
          <div class="split-media">${img(M.welcome.photo, 'British golden chinchilla cat of Golden Garden')}</div>
          <div class="prose"><h2 class="h2-sm">${esc(M.welcome.title)}</h2>${paras(M.welcome.text)}</div>
        </div>
      </section>

      <section class="wrap section">
        <div class="split reverse">
          <div class="split-media wide">${img(M.ourBritish.photo, 'Sun Star Chester for Golden Garden')}</div>
          <div class="prose"><h2>${esc(M.ourBritish.title)}</h2>${paras(M.ourBritish.text)}<div class="actions">${btn(M.ourBritish.button, 'btn-secondary')}</div></div>
        </div>
      </section>

      <section class="wrap section">
        <div class="topics">${M.topics.map((t) => `<article class="topic">${img(t.photo, '')}<div class="topic-body"><h3>${esc(t.title)}</h3>${paras(t.text)}<div class="actions">${btn(t.button, 'btn-secondary btn-sm')}</div></div></article>`).join('')}</div>
      </section>

      <section class="wrap section">
        <div class="split top">
          <div class="split-media">${img(M.faqPhoto, 'Longhair British golden chinchilla kitten')}</div>
          <div class="faq">${M.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><div class="answer">${paras(a)}</div></details>`).join('')}</div>
        </div>
      </section>

      ${formHTML()}`;
    },

    kittens() {
      const K = D.kittensPage;
      return `${intro(K)}
      <section class="wrap section first">${K.items.map((k) => `<article class="kitten-row">
        ${gallery(k.photos.map((p) => P(p, 1000)), k.name, '1 / 1')}
        <div class="kitten-info"><h2>${esc(k.name)}</h2><ul class="kitten-lines">${k.lines.map((l) => {
          const [a, ...b] = l.split(': ');
          return b.length ? `<li><span>${esc(a)}</span><b>${esc(b.join(': '))}</b></li>` : `<li class="breed">${esc(l)}</li>`;
        }).join('')}</ul></div>
      </article>`).join('')}</section>`;
    },

    parents() {
      const R = D.parentsPage;
      return `${intro(R)}
      <section class="wrap section first"><div class="parent-grid">${R.items.map(([breed, name, p]) => `<article class="parent">${img(P(p, 800), name)}<p class="parent-breed">${esc(breed)}</p><h2>${esc(name)}</h2></article>`).join('')}</div></section>`;
    },

    information() {
      const I = D.infoPage;
      return `${intro(I)}
      <section class="narrow section first"><div class="faq">${I.accordion.map((s, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(s.title)}</summary><div class="answer">${paras(s.body)}${s.list ? ticks(s.list) : ''}</div></details>`).join('')}</div></section>
      <section class="wrap section"><div class="split top"><h2>${esc(I.newParents.title)}</h2><div class="prose">${paras(I.newParents.body)}</div></div></section>
      <section class="wrap section"><div class="split">
        <div class="split-media">${img(I.firstDays.photo, 'Kitten in a new home')}</div>
        <p class="statement">${esc(I.firstDays.text)}</p>
      </div></section>
      <section class="wrap section"><div class="split reverse">
        <div class="split-media">${img(I.adaptation.photo, 'Kitten adapting to a new home')}</div>
        <div class="prose"><h2>${esc(I.adaptation.title)}</h2>${paras(I.adaptation.body)}</div>
      </div></section>
      <section class="wrap section"><blockquote class="quote">${esc(I.quote)}</blockquote></section>
      <section class="narrow section"><div class="note-card">${paras(I.deposit)}</div></section>`;
    },

    graduates() {
      const G = D.graduatesPage;
      return `${intro(G)}
      <section class="wrap section first"><div class="grad-grid">${G.items.map(([name, where, photos], i) => `<figure class="grad">
        <button type="button" data-lb="${i}" aria-label="${esc(name)}: open photos">${img(P(photos[0], 800), name)}${photos.length > 1 ? `<span class="gallery-count">1 / ${photos.length}</span>` : ''}</button>
        <figcaption><h2>${esc(name)}</h2><p>${esc(where)}</p></figcaption></figure>`).join('')}</div></section>`;
    },

    shows() {
      const S = D.showsPage;
      return `${intro(S)}
      <section class="wrap section first">${S.items.map((c) => `<article class="champion-wrap">
        <div class="champion">${c.photos.map((s, i) => img(s, `${c.name}, photo ${i + 1}`)).join('')}</div>
        <div class="champion-title"><h2>${esc(c.name)}</h2><span>${esc(c.title)}</span></div>
      </article>`).join('')}</section>`;
    },

    'about-kittens'() {
      const A = D.aboutKittens;
      const sec = (s) => `<section class="block">${s.title ? `<h2>${esc(s.title)}</h2>` : ''}${paras(s.intro)}<p class="list-title">${esc(s.listTitle)}</p>${ticks(s.list)}${paras(s.after)}</section>`;
      return `${intro(A)}
      <div class="wrap"><div class="pair">${A.photos.slice(0, 2).map((s) => img(s, 'Golden Garden kitten')).join('')}</div></div>
      <div class="narrow">${sec(A.character)}</div>
      <div class="wrap"><blockquote class="quote">${esc(A.quote)}</blockquote></div>
      <div class="narrow">${sec(A.coat)}</div>
      <div class="wrap"><div class="pair" style="margin-top:clamp(64px,7vw,112px)">${A.photos.slice(2).map((s) => img(s, 'Golden Garden kitten')).join('')}</div></div>
      <div class="narrow">${sec(A.moving)}</div>`;
    },

    'boy-or-girl'() {
      const B = D.boyOrGirl;
      return `<section class="wrap page-intro"><h1>${esc(B.title)}</h1><p class="kicker" style="margin-top:16px">${esc(B.kicker)}</p><p class="lead">${esc(B.text)}</p></section>
      <div class="wrap"><div class="pair">${B.photos.map((s) => img(s, 'British golden chinchilla kittens')).join('')}</div></div>
      <div class="narrow"><section class="block"><p class="statement">${esc(B.intro)}</p></section></div>
      <div class="wrap">
        <section class="block"><h2>${esc(B.nature.title)}</h2><div class="compare"><div><h3>Male</h3><p>${esc(B.nature.male)}</p></div><div><h3>Female</h3><p>${esc(B.nature.female)}</p></div></div><p class="lead" style="margin-top:32px">${esc(B.nature.note)}</p></section>
        <section class="block"><h2>${esc(B.looks.title)}</h2><div class="compare">${[B.looks.boy, B.looks.girl].map(([t, l]) => `<div><h3>${esc(t)}</h3>${ticks(l)}</div>`).join('')}</div></section>
      </div>`;
    },

    longhair() {
      const L = D.longhair;
      return `${intro(L)}
      <div class="wrap"><div class="pair">${L.photos.map((s) => img(s, 'British longhair golden chinchilla')).join('')}</div></div>
      <div class="narrow"><section class="block prose">${paras(L.body)}</section><section class="block"><h2>${esc(L.diffTitle)}</h2>${paras(L.diff)}</section></div>`;
    },

    colours() {
      const K = D.colours;
      return `${intro(K)}
      <div class="wrap">${K.items.map((c) => `<section class="colour">
        <div class="colour-head"><h2>${esc(c.name)}</h2><div>${paras(c.text)}</div></div>
        <div class="colour-row" tabindex="0" aria-label="${esc(c.name)}: photos">${c.photos.map((p) => img(P(p, 700), c.name)).join('')}</div>
      </section>`).join('')}</div>
      <div class="narrow"><section class="block prose">${paras(K.outro)}</section></div>`;
    },
  };

  /* ---------- Header, footer, widget ---------- */
  function renderChrome() {
    $('#logoImg').src = D.logo;
    $('#nav').innerHTML = H.menu.map(([l, r]) => `<a href="#/${r}" data-nav="${r}">${esc(l)}</a>`).join('');
    $('#mobileNav').innerHTML = H.menu.map(([l, r]) => `<a href="#/${r}">${esc(l)}</a>`).join('');
    $('#headerContacts').innerHTML = `<a class="contact-text" href="${tel}"><b>${esc(H.phone)}</b><span>${esc(H.city)}</span></a><div class="header-socials">${socials('icon-btn')}</div>`;
    $$('.book').forEach((b) => (b.textContent = H.button));
    $('#langMenu').innerHTML = H.languages.map(([code, name, url]) => `<li><a href="${url}" ${code === 'EN' ? 'aria-current="true"' : ''}>${esc(name)}<span>${esc(code)}</span></a></li>`).join('');
    $('#mobileContacts').innerHTML = `<a class="mobile-phone" href="${tel}">${esc(H.phone)}</a><p class="muted">${esc(H.city)}</p><div class="socials">${socials('social light')}</div>`;
    const F = D.footer;
    $('#footer').innerHTML = `<div class="wrap footer-top">
      <div class="footer-brand"><img src="${esc(D.logoBig)}" alt="Golden Garden cattery logo"><p>${esc(F.tagline)}</p></div>
      <div><h2>${esc(F.title)}</h2><ul class="perks">${F.perks.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      <div class="socials"><a class="social" href="${esc(F.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a><a class="social" href="${tel}" aria-label="Call">${ICON.phone}</a><a class="social" href="${esc(H.socials.telegram)}" target="_blank" rel="noopener" aria-label="Telegram">${ICON.tg}</a></div></div>
    </div>`;
    $('#widgetMenu').innerHTML = D.widget.map(([name, url]) => `<a href="${esc(url)}" ${url.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${name === 'Telegram' ? ICON.tg : name === 'Phone' ? ICON.phone : ICON.ig}<span>${esc(name)}</span></a>`).join('');
  }

  /* ---------- Router ---------- */
  const main = $('#main');
  function route() {
    const name = location.hash.replace(/^#\/?/, '').split('/')[0] || 'home';
    const toForm = name === 'form';
    const page = pages[toForm ? 'home' : name] || pages.home;
    main.innerHTML = page();
    const h = $('h1', main);
    document.title = !h || page === pages.home ? 'Golden Garden — British Golden Chinchilla' : `${h.textContent} — Golden Garden`;
    $$('[data-nav]').forEach((a) => (a.dataset.nav === name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    initGalleries(main);
    initForm();
    closeMenu();
    if (toForm) requestAnimationFrame(() => $('#apply').scrollIntoView());
    else window.scrollTo(0, 0);
  }

  /* ---------- Menus, lightbox, widget ---------- */
  const burger = $('.burger'), menu = $('#mobileMenu');
  function closeMenu() { menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  burger.addEventListener('click', () => { const open = menu.hidden; menu.hidden = !open; burger.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; });
  const langBtn = $('.lang-btn'), langMenu = $('#langMenu');
  langBtn.addEventListener('click', (e) => { e.stopPropagation(); langMenu.hidden = !langMenu.hidden; langBtn.setAttribute('aria-expanded', String(!langMenu.hidden)); });
  const wBtn = $('#widgetBtn'), wMenu = $('#widgetMenu');
  wBtn.addEventListener('click', (e) => { e.stopPropagation(); wMenu.hidden = !wMenu.hidden; wBtn.setAttribute('aria-expanded', String(!wMenu.hidden)); wBtn.innerHTML = wMenu.hidden ? ICON.chat : ICON.close; });
  wBtn.innerHTML = ICON.chat;
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.lang')) { langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); }
    if (!e.target.closest('.widget')) { wMenu.hidden = true; wBtn.setAttribute('aria-expanded', 'false'); wBtn.innerHTML = ICON.chat; }
    const lb = e.target.closest('[data-lb]');
    if (lb) {
      const [name, where, photos] = D.graduatesPage.items[Number(lb.dataset.lb)];
      $('#lbTrack').innerHTML = photos.map((p, i) => `<img src="${esc(P(p, 1600))}" alt="${esc(name)}, photo ${i + 1}">`).join('');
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
