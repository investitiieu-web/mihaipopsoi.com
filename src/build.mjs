// Static site generator for mihaipopsoi.com. No dependencies.
// Usage:  node src/build.mjs      → writes the deployable site into ./site
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STATES, stateNames, hallSeats } from './data/states.mjs';
import config from './config.mjs';
import en from './content/en.mjs';
import fr from './content/fr.mjs';
import ro from './content/ro.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const CONTENT = { en, fr, ro };

// ---------- helpers ----------
// Content strings may carry inline HTML (<em>, <a>); bare ampersands are escaped.
const t = (s) => String(s ?? '').replace(/&(?![a-zA-Z#0-9]+;)/g, '&amp;');
const attr = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (s) => String(s ?? '').replace(/<[^>]+>/g, '');
const isExternal = (href) => /^https?:/.test(href);

const ICON = {
  arrow: '<svg class="ico ico--arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg class="ico ico--back" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H4M7.5 4.5 4 8l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down: '<svg class="ico ico--down" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  out: '<svg class="ico ico--out" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5h6.5V10M12 4 4 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

// ---------- the hall: 193 seats of the same size ----------
const SEATS = hallSeats();
const HOME = STATES.findIndex(([code]) => code === 'MD');
const DOT = 8.5;
const HALL_BOX = '-292 -292 584 316';

function heroHall() {
  const dots = SEATS.map((s, i) => `<circle${i === HOME ? ' class="is-home"' : ''} style="--r:${s.row}" cx="${s.x}" cy="${s.y}" r="${DOT}"/>`).join('');
  return `<svg class="hero-hall" viewBox="${HALL_BOX}" aria-hidden="true" focusable="false">${dots}</svg>`;
}
function liveHall(label) {
  const g = SEATS.map((s, i) => `<g class="st${i === HOME ? ' is-home' : ''}" data-i="${i}" style="--r:${s.row}"><circle class="hit" cx="${s.x}" cy="${s.y}" r="12.6"/><circle class="dot" cx="${s.x}" cy="${s.y}" r="${DOT}"/></g>`).join('');
  return `<svg class="hall-live" viewBox="${HALL_BOX}" role="img" aria-label="${attr(label)}" data-hall data-home="${HOME}"><rect class="rostrum" x="-36" y="-22" width="72" height="20" rx="10"/>${g}</svg>`;
}
function dotLine() {
  const dots = SEATS.map((_, i) => `<circle${i === HOME ? ' class="is-home"' : ''} cx="${5 + i * 10}" cy="6" r="${i === HOME ? 4.5 : 2.6}"/>`).join('');
  return `<svg class="dotline" viewBox="0 0 1930 12" aria-hidden="true" focusable="false">${dots}</svg>`;
}
// Brand mark: the hall in miniature, two rows of seats.
const MARK_DOTS = [[9.5, 22.5], [16, 16], [22.5, 22.5], [3, 22.5], [6.81, 13.31], [16, 9.5], [25.19, 13.31], [29, 22.5]];
function markSvg(cls = 'mark') {
  return `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${MARK_DOTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3"/>`).join('')}</svg>`;
}
function faviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0058D2"/><g fill="#fff">${MARK_DOTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3"/>`).join('')}</g></svg>\n`;
}

// ---------- sections ----------
function header(c, L, links, X) {
  const nav = [
    [X.anchor('#vision'), c.nav.vision],
    [X.anchor('#priorities'), c.nav.priorities],
    [X.anchor('#session'), c.nav.session],
    [X.anchor('#news'), c.nav.news],
    [X.anchor('#endorsements'), c.nav.endorsements],
    [X.anchor('#candidate'), c.nav.candidate],
  ];
  return `
<header class="top" data-top>
  <div class="wrap top-row">
    <a class="brand" href="${X.anchor('#top')}" aria-label="${attr(c.nav.home)}">${markSvg()}<span class="brand-name">Mihai Popșoi</span><span class="brand-tag">${t(c.nav.tag)}</span></a>
    <nav class="nav" id="nav" aria-label="${attr(c.nav.label)}">
      <ul>${nav.map(([href, label]) => `<li><a href="${href}">${t(label)}</a></li>`).join('')}<li class="nav-contact"><a href="${X.anchor('#contact')}">${t(c.nav.contact)}</a></li></ul>
    </nav>
    <ul class="langs" aria-label="${attr(c.nav.languages)}">${links.map((l) => `<li><a href="${l.href}" lang="${l.code}" hreflang="${l.code}"${l.code === L.code ? ' aria-current="true"' : ''} title="${attr(l.name)}">${l.code.toUpperCase()}</a></li>`).join('')}</ul>
    <a class="btn btn--sm top-cta" href="${X.statementLink}">${t(c.nav.statement)}</a>
    <button class="burger" type="button" aria-controls="nav" aria-expanded="false" data-burger><span class="sr">${t(c.nav.menu)}</span><span class="burger-bars" aria-hidden="true"></span></button>
  </div>
</header>`;
}

function hero(c, X) {
  const h = c.hero;
  return `
<section class="hero" id="top">
  <div class="hero-card">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="chip">${t(h.eyebrow)}</p>
        <h1 class="hero-name">Mihai Popșoi</h1>
        <p class="hero-role">${t(h.role)}</p>
        <p class="hero-theme">${t(h.theme)}</p>
        <p class="hero-themesub">${t(h.themeSub)}</p>
        <div class="actions">
          <a class="btn" href="${X.statementLink}">${t(h.cta1)}${ICON.arrow}</a>
          <a class="btn btn--white" href="${X.A(h.cvHref)}">${t(h.cta2)}${ICON.down}</a>
        </div>
        <p class="hero-meta">${t(h.meta)}</p>
      </div>
      <figure class="hero-figure">
        <picture class="hero-portrait">
          <source srcset="${X.A('assets/img/mihai-popsoi-hero.webp')}" type="image/webp">
          <img src="${X.A('assets/img/mihai-popsoi-hero.jpg')}" width="960" height="1282" alt="${attr(h.portraitAlt)}" fetchpriority="high">
        </picture>
        <a class="hero-seat" href="#hall">${heroHall()}<span class="hero-seat-t">${t(c.theme.motif.title)}</span><span class="hero-seat-l">${t(c.theme.motif.finderLabel)}${ICON.arrow}</span></a>
      </figure>
    </div>
    <div class="wrap hero-foot">
      <ol class="planks" aria-label="${attr(h.planksLabel)}">${c.vision.pillars.map((p, i) => `<li><a href="${X.anchor('#priorities')}"><span class="plank-n" aria-hidden="true">${i + 1}</span><span class="plank-t">${t(p.title)}</span></a></li>`).join('')}</ol>
    </div>
  </div>
</section>`;
}

function theme(c, names, X) {
  const s = c.theme;
  return `
<section class="sec" id="vision">
  <div class="wrap">
    <div class="theme-grid">
      <header class="theme-head">
        <p class="eyebrow">${t(s.eyebrow)}</p>
        <h2>${t(s.title)}</h2>
      </header>
      <div class="theme-copy">
        <div class="prose prose--lg">${s.paras.map((p) => `<p>${t(p)}</p>`).join('')}</div>
        <p class="theme-more"><a href="${X.statementLink}">${t(s.more)}${ICON.arrow}</a></p>
        <p class="sign"><span class="sign-name">Mihai Popșoi</span><span class="sign-role">${t(s.signRole)}</span></p>
      </div>
    </div>
    <div class="hall" id="hall">
      <div class="hall-info">
        <h3 class="hall-title">${t(s.motif.title)}</h3>
        <p class="hall-text">${t(s.motif.text)}</p>
        <div class="finder">
          <label for="finder">${t(s.motif.finderLabel)}</label>
          <input id="finder" type="text" list="finder-list" autocomplete="off" spellcheck="false" placeholder="${attr(s.motif.finderPlaceholder)}" data-finder>
          <datalist id="finder-list">${names.map((n) => `<option value="${attr(n.name)}"></option>`).join('')}</datalist>
        </div>
        <p class="hall-note">${t(s.motif.note)}</p>
      </div>
      <div class="hall-stage">
        ${liveHall(s.motif.alt)}
        <p class="hall-read" aria-live="polite"><strong data-hall-name>${t(names[HOME].name)}</strong><span data-hall-num>${t(s.motif.seatOf.replace('{n}', HOME + 1))}</span></p>
      </div>
    </div>
  </div>
  <script type="application/json" id="hall-data">${JSON.stringify({ names: names.map((n) => n.name), label: s.motif.seatOf }).replace(/</g, '\\u003c')}</script>
</section>`;
}

function vision(c, X) {
  const v = c.vision;
  return `
<section class="sec sec--soft" id="priorities">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow">${t(v.eyebrow)}</p>
      <h2>${t(v.title)}</h2>
      <p class="lead">${t(v.lead)}</p>
    </header>
    <ul class="pillars3">${v.pillars.map((p, i) => `<li><span class="pillar3-n" aria-hidden="true">${i + 1}</span><span>${t(p.title)}</span></li>`).join('')}</ul>
    <h3 class="pillars-h">${t(v.prioritiesTitle)}</h3>
    <ol class="pillars">${v.priorities.map((p, i) => `
      <li class="pillar" id="priority-${i + 1}">
        <span class="pillar-n" aria-hidden="true">${i + 1}</span>
        <div class="pillar-main"><h3>${t(p.title)}</h3><p>${t(p.premise)}</p></div>
        <ul class="pillar-list">${p.items.map((it) => `<li>${t(it)}</li>`).join('')}</ul>
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}

function leadership(c, X) {
  const l = c.leadership;
  return `
<section class="sec" id="leadership">
  <div class="wrap">
    <div class="lead-grid">
      <header class="theme-head">
        <p class="eyebrow">${t(l.eyebrow)}</p>
        <h2>${t(l.title)}</h2>
      </header>
      <div class="lead-copy">
        <div class="prose prose--lg">${l.paras.map((p) => `<p>${t(p)}</p>`).join('')}</div>
      </div>
    </div>
    <div class="lead-foot">
      <div class="quiet">
        <p class="quiet-k">${t(l.quiet.label)}</p>
        <h3 class="quiet-t">${t(l.quiet.title)}</h3>
        <p class="quiet-s">${t(l.quiet.sub)}</p>
        <p class="quiet-x">${t(l.quiet.text)}</p>
      </div>
      <aside class="pledge">
        <h3>${t(l.commitmentsTitle)}</h3>
        <ul>${l.commitments.map((it) => `<li>${t(it)}</li>`).join('')}</ul>
      </aside>
    </div>
  </div>
</section>`;
}

function session(c) {
  const s = c.session;
  return `
<section class="sec sec--sky" id="session">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow">${t(s.eyebrow)}</p>
      <h2>${t(s.title)}</h2>
      <p class="lead">${t(s.lead)}</p>
    </header>
    <ol class="calendar">${s.items.map((it) => `
      <li><p class="cal-when">${t(it.when)}</p><h3>${t(it.title)}</h3><p>${t(it.text)}</p></li>`).join('')}
    </ol>
    <div class="road">
      <h3 class="road-title">${t(s.road.title)}</h3>
      <ol class="road-steps">${s.road.steps.map((st) => `
        <li${st.done ? ' class="is-done"' : ''}><span class="road-when">${t(st.when)}</span><strong>${t(st.title)}</strong><p>${t(st.text)}</p></li>`).join('')}
      </ol>
    </div>
  </div>
</section>`;
}

function news(c, X) {
  const n = c.news;
  const item = (it) => {
    const ext = it.href && isExternal(it.href);
    const href = it.href ? (ext ? attr(it.href) : X.page(it.href)) : '';
    const cta = it.href ? `<a class="ni-cta" href="${href}"${ext ? ' rel="noopener"' : ''}>${t(it.cta)}${ext ? ICON.out : ICON.arrow}</a>` : '';
    return `
      <li class="ni">
        <p class="ni-meta"><span class="ni-date">${t(it.date)}</span>${it.tag ? `<span class="ni-tag">${t(it.tag)}</span>` : ''}</p>
        <h3>${t(it.title)}</h3>
        <p>${t(it.text)}</p>
        ${cta}
      </li>`;
  };
  return `
<section class="sec sec--sky" id="news">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow">${t(n.eyebrow)}</p>
      <h2>${t(n.title)}</h2>
      <p class="lead">${t(n.lead)}</p>
    </header>
    <ol class="news">${n.items.map(item).join('')}
    </ol>
  </div>
</section>`;
}

function endorsements(c) {
  const e = c.endorsements;
  const has = Array.isArray(e.items) && e.items.length;
  return `
<section class="sec" id="endorsements">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow">${t(e.eyebrow)}</p>
      <h2>${t(e.title)}</h2>
      <p class="lead">${t(e.lead)}</p>
    </header>
    ${has
      ? `<ul class="endorse">${e.items.map((q) => `
      <li class="eq"><blockquote><p>${t(q.quote)}</p></blockquote><figcaption><span class="eq-n">${t(q.name)}</span>${q.role ? `<span class="eq-r">${t(q.role)}</span>` : ''}</figcaption></li>`).join('')}
    </ul>`
      : `<div class="endorse-empty"><p>${t(e.empty)}</p></div>`}
  </div>
</section>`;
}

function candidate(c) {
  const k = c.candidate;
  const list = (rows) => `<ol class="tl" data-tl>${rows.map((r) => `<li><span class="tl-y">${t(r.years)}</span><div><strong>${t(r.role)}</strong>${r.org ? `<span>${t(r.org)}</span>` : ''}</div></li>`).join('')}</ol>`;
  const pubs = k.pubs || en.candidate.pubs; // publication titles are shared across languages
  const pub = (p) => `<li>${p.href ? `<a href="${attr(p.href)}" rel="noopener">${t(p.title)}</a>` : `<span class="pub-t">${t(p.title)}</span>`}<span class="pub-m">${t(p.meta)}</span></li>`;
  return `
<section class="sec" id="candidate">
  <div class="wrap">
    <div class="cand-grid">
      <div class="cand-intro">
        <p class="eyebrow">${t(k.eyebrow)}</p>
        <h2>${t(k.title)}</h2>
        <div class="prose">${k.bio.map((p) => `<p>${t(p)}</p>`).join('')}</div>
        ${k.quote ? `<figure class="voice"><blockquote><p>${t(k.quote.text)}</p></blockquote><figcaption>${t(k.quote.source)}</figcaption></figure>` : ''}
        <h3 class="mini">${t(k.languagesTitle)}</h3>
        <ul class="tongues">${k.languages.map((l) => `<li><strong>${t(l.name)}</strong><span>${t(l.level)}</span></li>`).join('')}</ul>
      </div>
      <div class="cand-cv">
        <h3 class="mini">${t(k.careerTitle)}</h3>
        ${list(k.career)}
        <h3 class="mini">${t(k.educationTitle)}</h3>
        ${list(k.education)}
      </div>
    </div>
    <div class="pubs">
      <div class="pubs-head"><h3>${t(k.pubsTitle)}</h3><p>${t(k.pubsLead)}</p></div>
      <div class="pubs-cols">
        <div><h4>${t(k.pubsBook)}</h4><ul class="pub-list">${pubs.books.map(pub).join('')}</ul>
        <h4>${t(k.pubsChapters)}</h4><ul class="pub-list">${pubs.chapters.map(pub).join('')}</ul></div>
        <div><h4>${t(k.pubsArticles)}</h4><ul class="pub-list pub-list--tight">${pubs.articles.map(pub).join('')}</ul></div>
      </div>
    </div>
  </div>
</section>`;
}

function moldova(c) {
  const m = c.moldova;
  return `
<section class="sec sec--soft" id="moldova">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow">${t(m.eyebrow)}</p>
      <h2>${t(m.title)}</h2>
      <p class="lead">${t(m.lead)}</p>
    </header>
    <ul class="figures">${m.facts.map((f) => `
      <li><p class="fig">${t(f.figure)}</p><h3>${t(f.label)}</h3><p>${t(f.text)}</p></li>`).join('')}
    </ul>
    ${m.sources ? `<p class="sources">${t(m.sources)}</p>` : ''}
  </div>
</section>`;
}

function documents(c, X) {
  const d = c.documents;
  const item = (it) => {
    if (!it.href) {
      return `
      <li><div class="doc doc--soon"><span class="doc-kind">${t(it.kind)}</span><span class="doc-title">${t(it.title)}</span><span class="doc-meta">${t(it.meta)}</span></div></li>`;
    }
    if (it.internal) {
      return `
      <li><a class="doc" href="${X.page(it.href)}"><span class="doc-kind">${t(it.kind)}</span><span class="doc-title">${t(it.title)}</span><span class="doc-meta">${t(it.meta)}</span>${ICON.arrow}</a></li>`;
    }
    const ext = isExternal(it.href);
    return `
      <li><a class="doc" href="${ext ? attr(it.href) : X.A(it.href)}"${ext ? ' rel="noopener"' : ' download'}><span class="doc-kind">${t(it.kind)}</span><span class="doc-title">${t(it.title)}</span><span class="doc-meta">${t(it.meta)}</span>${ext ? ICON.out : ICON.down}</a></li>`;
  };
  return `
<section class="sec" id="documents">
  <div class="wrap">
    <header class="sec-head">
      <p class="eyebrow">${t(d.eyebrow)}</p>
      <h2>${t(d.title)}</h2>
      <p class="lead">${t(d.lead)}</p>
    </header>
    <ul class="docs">${d.items.map(item).join('')}
    </ul>
  </div>
</section>`;
}

function contact(c) {
  const k = c.contact;
  return `
<section class="sec--contact" id="contact">
  <div class="contact-card">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow">${t(k.eyebrow)}</p>
        <h2>${t(k.title)}</h2>
        <p class="lead">${t(k.lead)}</p>
      </header>
      <div class="contacts">${k.blocks.map((b) => `
        <address class="contact">
          <h3>${t(b.title)}</h3>
          <p>${b.lines.map(t).join('<br>')}</p>
          <ul>${b.links.map((l) => `<li><a href="${attr(l.href)}"${isExternal(l.href) ? ' rel="noopener"' : ''}>${t(l.label)}</a></li>`).join('')}</ul>
        </address>`).join('')}
      </div>
    </div>
  </div>
</section>`;
}

// ---------- the full vision statement (its own page) ----------
function statementPage(c, X) {
  const s = c.statement;
  const toc = s.sections.map((sec, i) => `<li><a href="#s-${i}">${sec.n ? `<span class="toc-n">${t(sec.n)}.</span> ` : ''}${t(sec.heading)}</a></li>`).join('');
  const body = s.sections.map((sec, i) => `
      <section class="st-sec" id="s-${i}">
        <h2>${sec.n ? `<span class="st-n">${t(sec.n)}.</span> ` : ''}${t(sec.heading)}</h2>
        ${sec.paras.map((p) => `<p>${t(p)}</p>`).join('')}
        ${sec.sub ? sec.sub.map((su) => `<div class="st-sub"><h3>${t(su.heading)}</h3>${su.paras.map((p) => `<p>${t(p)}</p>`).join('')}</div>`).join('') : ''}
      </section>`).join('');
  return `
<section class="st-top">
  <div class="wrap">
    <a class="st-back" href="${X.anchor('#top')}">${ICON.back}${t(s.backLabel)}</a>
    <p class="eyebrow">${t(s.eyebrow)}</p>
    <h1 class="st-title">${t(s.title)}</h1>
    <p class="st-subtitle">${t(s.subtitle)}</p>
    <p class="st-motto">${t(s.motto)}</p>
    <p class="st-mottosub">${t(s.mottoSub)}</p>
    ${s.note ? `<p class="st-note">${t(s.note)}</p>` : ''}
  </div>
</section>
<div class="wrap st-wrap">
  <nav class="st-toc" aria-label="${attr(s.tocTitle)}">
    <p class="st-toc-t">${t(s.tocTitle)}</p>
    <ol>${toc}</ol>
  </nav>
  <article class="st-body">
    ${body}
    <p class="st-closing">${t(s.closing)}</p>
    <p class="sign"><span class="sign-name">Mihai Popșoi</span><span class="sign-role">${t(c.theme.signRole)}</span></p>
  </article>
</div>`;
}

function footer(c, links, L, X) {
  const f = c.footer;
  const flink = (l) => {
    if (l.anchor) return `<li><a href="${X.anchor(l.href)}">${t(l.label)}</a></li>`;
    if (l.internal) return `<li><a href="${X.page(l.href)}">${t(l.label)}</a></li>`;
    return `<li><a href="${attr(l.href)}"${isExternal(l.href) ? ' rel="noopener"' : ''}>${t(l.label)}</a></li>`;
  };
  return `
<footer class="foot">
  <div class="wrap">
    ${dotLine()}
    <div class="foot-grid">
      <div class="foot-brand"><p class="foot-name">${markSvg()}Mihai Popșoi</p><p class="foot-line">${t(f.line)}</p></div>
      <ul class="foot-links">${f.links.map(flink).join('')}</ul>
      <ul class="foot-langs">${links.map((l) => `<li><a href="${l.href}" lang="${l.code}" hreflang="${l.code}"${l.code === L.code ? ' aria-current="true"' : ''}>${t(l.name)}</a></li>`).join('')}</ul>
    </div>
    <div class="foot-legal"><p>${t(f.notice)}</p><p>${t(f.rights)}</p></div>
  </div>
</footer>`;
}

// ---------- page ----------
function page(c, L, kind) {
  const isHome = kind === 'home';
  const dir = isHome ? L.path : L.path + 'vision-statement/';
  const depth = dir.split('/').filter(Boolean).length;
  const up = '../'.repeat(depth);
  const base = isHome ? '' : up + L.path; // prefix to reach this language's home page
  const A = (p) => up + p; // asset path, relative to the site root
  const anchor = (id) => base + id; // in-page anchor (home) or link back to home (statement)
  const pageHref = (p) => (isHome ? p : base + p); // a home-relative page path, resolved for this page
  const X = { A, anchor, page: pageHref, statementLink: pageHref('vision-statement/') };

  const links = config.languages.map((l) => ({ ...l, href: isHome ? (up + l.path || './') : up + l.path + 'vision-statement/' }));
  const url = config.baseUrl + '/' + dir;
  const names = stateNames(L.code);

  const title = isHome ? c.meta.title : `${strip(c.statement.title)} · Mihai Popșoi`;
  const description = isHome ? c.meta.description : `${strip(c.statement.subtitle)}. ${strip(c.statement.motto)}`;

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Mihai Popșoi',
    jobTitle: strip(c.meta.jobTitle),
    nationality: 'Republic of Moldova',
    url: config.baseUrl + '/',
    image: config.baseUrl + '/assets/img/mihai-popsoi-official-portrait.jpg',
    sameAs: config.sameAs,
  };

  const main = isHome
    ? [hero(c, X), theme(c, names, X), vision(c, X), leadership(c, X), session(c), news(c, X), endorsements(c), candidate(c), moldova(c), documents(c, X), contact(c)].join('\n')
    : statementPage(c, X);

  return `<!doctype html>
<html lang="${L.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t(title)}</title>
<meta name="description" content="${attr(description)}">
${config.draft ? '<meta name="robots" content="noindex, nofollow">' : ''}
<link rel="canonical" href="${url}">
${config.languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${config.baseUrl}/${isHome ? l.path : l.path + 'vision-statement/'}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${config.baseUrl}/${isHome ? '' : 'vision-statement/'}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Mihai Popșoi">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${config.baseUrl}/assets/img/share.jpg">
<meta property="og:locale" content="${c.meta.locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${A('favicon.svg')}" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Onest:wght@400..700&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="${A('assets/css/site.css')}">
<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>
</head>
<body${isHome ? '' : ' class="page-statement"'}>
<a class="skip" href="#main">${t(c.nav.skip)}</a>
${config.draft ? `<p class="draft" role="note">${t(c.draft)}</p>` : ''}
${header(c, L, links, X)}
<main id="main">
${main}
</main>
${footer(c, links, L, X)}
<script src="${A('assets/js/site.js')}" defer></script>
</body>
</html>
`;
}

// ---------- write ----------
function out(rel, body) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, body);
  console.log('wrote', rel, `(${(Buffer.byteLength(body) / 1024).toFixed(1)} kB)`);
}

for (const L of config.languages) {
  out(L.path + 'index.html', page(CONTENT[L.code], L, 'home'));
  out(L.path + 'vision-statement/index.html', page(CONTENT[L.code], L, 'statement'));
}
out('favicon.svg', faviconSvg());
out('robots.txt', config.draft ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${config.baseUrl}/sitemap.xml\n`);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${config.languages.flatMap((l) => [`  <url><loc>${config.baseUrl}/${l.path}</loc></url>`, `  <url><loc>${config.baseUrl}/${l.path}vision-statement/</loc></url>`]).join('\n')}\n</urlset>\n`);
