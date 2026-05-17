// VvI — Renderer: reads VVI_EVENTS / VVI_NEWS from content.js, builds DOM

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function icon(key, size, strokeColor) {
  const s = size || 46;
  const c = strokeColor || 'currentColor';
  const attr = `width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"`;
  const paths = {
    pulse:      '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    briefcase:  '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>',
    search:     '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
    shield:     '<path d="M12 2l7 4v6c0 4.4-3 8.3-7 9.4C8 20.3 5 16.4 5 12V6l7-4z"/><path d="m9 12 2 2 4-4"/>',
    chip:       '<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M7 9H4M7 12H4M7 15H4M17 9h3M17 12h3M17 15h3M9 7V4M12 7V4M15 7V4M9 17v3M12 17v3M15 17v3"/>',
    globe:      '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    newsletter: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  };
  return `<svg ${attr}>${paths[key] || ''}</svg>`;
}

const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
const LOC   = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

function renderAgenda() {
  const el = document.getElementById('agenda-content');
  if (!el || typeof VVI_EVENTS === 'undefined') return;

  const byYear = {};
  VVI_EVENTS.forEach(ev => {
    (byYear[ev.year] = byYear[ev.year] || []).push(ev);
  });
  const years = Object.keys(byYear).map(Number).sort((a, b) => b - a);

  let html = '';
  years.forEach(year => {
    const events = byYear[year];
    const rich = events.filter(e => e.speakers || e.program);
    const past = events.filter(e => !e.speakers && !e.program);

    html += `<div class="agenda-year-section">`;
    html += `<div class="agenda-year-label fade-in"><span>${year}</span><div class="agenda-year-line"></div></div>`;

    rich.forEach(ev => {
      html += `<div class="agenda-card fade-in">`;
      html += `<div class="agenda-card-visual" style="background:${esc(ev.gradient)}">`;
      html += `<div class="agenda-card-icon">${icon(ev.icon, 46, 'currentColor')}</div>`;
      html += `<div class="agenda-card-date"><span class="day">${esc(ev.day)}</span><span class="month-year">${esc(ev.month)} ${year}</span></div>`;
      html += `</div><div class="agenda-card-body">`;

      if (ev.location || ev.time) {
        const loc = ev.location ? esc(ev.location) : '';
        const sep = ev.location && ev.time ? ' &nbsp;·&nbsp; ' : '';
        const tim = ev.time ? esc(ev.time) : '';
        html += `<div class="agenda-card-meta">${LOC} ${loc}${sep}${tim}</div>`;
      }

      html += `<h3>${esc(ev.title)}</h3>`;
      if (ev.description) html += `<p class="agenda-card-description">${esc(ev.description)}</p>`;

      if (ev.speakers && ev.speakers.length) {
        html += `<div class="agenda-card-speakers">`;
        ev.speakers.forEach(sp => {
          html += `<div class="agenda-card-speaker"><strong>${esc(sp.name)}</strong> – ${esc(sp.org)}: ${esc(sp.desc)}</div>`;
        });
        html += `</div>`;
      }

      if (ev.program && ev.program.length) {
        html += `<table class="agenda-card-program">`;
        ev.program.forEach(row => {
          html += `<tr><td>${esc(row.time)}</td><td>${esc(row.activity)}</td></tr>`;
        });
        html += `</table>`;
      }

      if (!ev.past && (ev.registerUrl || ev.contact)) {
        html += `<div class="agenda-card-actions">`;
        if (ev.registerUrl) {
          html += `<a href="${esc(ev.registerUrl)}" class="btn btn-accent" style="font-size:14px;padding:11px 26px">Registreren</a>`;
        }
        if (ev.contact) {
          html += `<span class="agenda-card-contact">Vragen? <a href="mailto:${esc(ev.contact)}">${esc(ev.contact)}</a></span>`;
        }
        html += `</div>`;
      }

      html += `</div></div>`;
    });

    if (past.length) {
      html += `<div class="agenda-past-grid">`;
      past.forEach((ev, i) => {
        const delay = i > 0 ? ` fade-in-delay-${i}` : '';
        html += `<div class="agenda-past-card fade-in${delay}">`;
        html += `<div class="agenda-past-visual" style="background:${esc(ev.gradient)}">`;
        html += icon(ev.icon, 36, 'white');
        html += `<span class="agenda-past-day">${esc(ev.day)}</span>`;
        html += `<span class="agenda-past-month">${esc(ev.month)} ${year}</span>`;
        html += `</div>`;
        html += `<div class="agenda-past-body"><h3>${esc(ev.title)}</h3><span class="agenda-past-tag">Afgelopen</span></div>`;
        html += `</div>`;
      });
      html += `</div>`;
    }

    html += `</div>`;
  });

  el.innerHTML = html;
}

function renderNews() {
  const el = document.getElementById('news-content');
  if (!el || typeof VVI_NEWS === 'undefined') return;

  let html = '';
  VVI_NEWS.forEach(item => {
    html += `<div class="news-full-card fade-in">`;
    if (item.image) {
      html += `<img src="${esc(item.image)}" class="news-full-card-img" alt="${esc(item.title)}" loading="lazy">`;
    } else {
      html += `<div class="news-full-card-img-placeholder" style="background:${esc(item.gradient)} !important;">`;
      html += icon(item.icon, 52, 'rgba(255,255,255,0.65)');
      html += `<span style="font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.35)">${esc(item.dateShort)}</span>`;
      html += `</div>`;
    }
    html += `<div class="news-full-card-body">`;
    html += `<div class="card-meta">${esc(item.date)}</div>`;
    html += `<h2 class="card-title">${esc(item.title)}</h2>`;
    html += `<p class="card-excerpt">${esc(item.excerpt)}</p>`;
    html += `<a href="${esc(item.linkUrl)}" class="card-link" style="margin-top:20px">Lees meer ${ARROW}</a>`;
    html += `</div></div>`;
  });

  el.innerHTML = html;
}

function renderHomepageNews() {
  const el = document.getElementById('homepage-news');
  if (!el || typeof VVI_NEWS === 'undefined') return;

  const delays = ['', ' fade-in-delay-1', ' fade-in-delay-2'];
  let html = '';
  VVI_NEWS.slice(0, 3).forEach((item, i) => {
    html += `<article class="card fade-in${delays[i]}">`;
    if (item.image) {
      html += `<img src="${esc(item.image)}" class="card-image" alt="${esc(item.title)}" loading="lazy">`;
    } else {
      html += `<div class="card-image-placeholder" style="background:${esc(item.gradient)};">`;
      html += icon(item.icon, 44, 'rgba(255,255,255,0.6)');
      html += `</div>`;
    }
    html += `<div class="card-body">`;
    html += `<div class="card-meta">${esc(item.date)}</div>`;
    html += `<h3 class="card-title">${esc(item.title)}</h3>`;
    html += `<p class="card-excerpt">${esc(item.excerptShort)}</p>`;
    html += `<a href="nieuwsberichten.html" class="card-link">Lees meer ${ARROW}</a>`;
    html += `</div></article>`;
  });

  el.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', () => {
  renderAgenda();
  renderNews();
  renderHomepageNews();
});
