// =====================================================================
// Catherine Maponya portfolio — loads content from the /data folder
// (data/projects.json and data/skills.json) and builds the page sections.
// Edit content in the /admin page or directly in those JSON files.
// =====================================================================

// ---------- Card artwork (used when a project has no image) ----------
var ART = {
  bars: '<g fill="#344b43"><rect x="30" y="100" width="28" height="70"/><rect x="70" y="70" width="28" height="100"/><rect x="110" y="88" width="28" height="82"/><rect x="150" y="45" width="28" height="125" fill="#154cee"/><rect x="190" y="62" width="28" height="108"/><rect x="230" y="30" width="28" height="140"/></g>',
  pipeline: '<g fill="none" stroke="#344b43" stroke-width="2"><rect x="30" y="40" width="70" height="50" rx="3"/><rect x="200" y="40" width="70" height="50" rx="3"/><rect x="115" y="100" width="70" height="50" rx="3" fill="#e58b57" stroke="#e58b57"/><path d="M100 65 L150 100 M200 65 L150 100"/></g>',
  donut: '<circle cx="90" cy="85" r="50" fill="none" stroke="#344b43" stroke-width="22" stroke-dasharray="200 314"/><circle cx="90" cy="85" r="50" fill="none" stroke="#154cee" stroke-width="22" stroke-dasharray="80 314" stroke-dashoffset="-200"/><polyline points="170,120 195,95 220,105 245,60 275,70" fill="none" stroke="#344b43" stroke-width="3"/>',
  line: '<polygon points="0,140 40,120 80,128 120,90 160,98 200,60 240,72 300,30 300,170 0,170" fill="#154cee" opacity=".12"/><polyline points="0,140 40,120 80,128 120,90 160,98 200,60 240,72 300,30" fill="none" stroke="#154cee" stroke-width="3"/>',
  pitch: '<g fill="none" stroke="#1d2623" stroke-opacity=".35" stroke-width="2"><rect x="20" y="20" width="260" height="130"/><line x1="150" y1="20" x2="150" y2="150"/><circle cx="150" cy="85" r="22"/><rect x="20" y="55" width="34" height="60"/><rect x="246" y="55" width="34" height="60"/></g><circle cx="205" cy="70" r="7" fill="#6cabdd"/><circle cx="110" cy="110" r="7" fill="#6cabdd"/><circle cx="175" cy="115" r="7" fill="#e58b57"/>',
  radar: '<g fill="#132257"><rect x="40" y="110" width="20" height="40"/><rect x="70" y="80" width="20" height="70"/><rect x="100" y="95" width="20" height="55"/><rect x="130" y="50" width="20" height="100"/></g><g fill="none" stroke="#132257" stroke-width="2"><circle cx="225" cy="85" r="45"/><polygon points="225,45 262,72 250,118 200,118 188,72" fill="#132257" fill-opacity=".15"/></g>'
};
var TONE = { 'Business Intelligence': 't-bi', 'SQL Analysis': 't-sql', 'Data Visualisation': 't-ls', 'Sports Analytics': 't-fb' };

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

function artHTML(p) {
  if (p.image) return '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '">';
  return '<svg viewBox="0 0 300 170" preserveAspectRatio="none">' + (ART[p.art] || ART.bars) + '</svg>';
}

// Words used by the filter buttons (Power BI, SQL, Looker Studio, Football)
function filterTags(p) {
  var hay = (p.tools || []).concat(p.category || '').join(' ').toLowerCase(), t = [];
  if (hay.indexOf('power bi') > -1) t.push('powerbi');
  if (hay.indexOf('sql') > -1) t.push('sql');
  if (hay.indexOf('looker') > -1) t.push('looker');
  if (hay.indexOf('sports') > -1) t.push('football');
  return t.join(' ');
}

function cardHTML(p, i) {
  var link = 'project.html?p=' + encodeURIComponent(p.slug);
  return '<article class="proj" data-tags="' + filterTags(p) + '">' +
    '<a class="art ' + (TONE[p.category] || 't-sql') + '" href="' + link + '">' + artHTML(p) +
      '<span class="num">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<span class="tool">' + esc((p.tools || []).slice(0, 2).join(' · ')) + '</span></a>' +
    '<div class="body"><span class="mono">' + esc(p.category) + '</span>' +
      '<h3><a href="' + link + '">' + esc(p.title) + '</a></h3>' +
      '<p>' + esc(p.summary) + '</p>' +
      '<div class="tags">' + (p.tools || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<a class="repo" href="' + link + '">View project <small>' + (p.stars ? '★ ' + p.stars + ' ' : '') + '→</small></a>' +
    '</div></article>';
}

function getJSON(url) {
  return fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.json(); });
}

function showLoadError(el) {
  el.innerHTML = '<p class="load-error">Content couldn\'t load. If you opened this file by double-clicking it, ' +
    'open it with the <b>Live Server</b> extension in VS Code instead (right-click the file → “Open with Live Server”).</p>';
}

// ---------- Project grid (home + projects page) ----------
var grid = document.getElementById('project-grid');
if (grid) {
  getJSON('data/projects.json').then(function (d) {
    var list = d.projects || [];
    if (grid.dataset.featured) list = list.filter(function (p) { return p.featured; });
    grid.innerHTML = list.map(cardHTML).join('');
  }).catch(function () { showLoadError(grid); });
}

// ---------- Filter buttons ----------
document.querySelectorAll('.filters').forEach(function (bar) {
  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('button'); if (!btn) return;
    bar.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === btn); });
    var f = btn.dataset.f;
    document.querySelectorAll('.proj').forEach(function (card) {
      card.classList.toggle('hide', f !== 'all' && card.dataset.tags.split(' ').indexOf(f) === -1);
    });
  });
});

// ---------- Tech stack + roadmap ----------
var stackEl = document.getElementById('stack-grid'), roadEl = document.getElementById('roadmap-grid');
if (stackEl || roadEl) {
  getJSON('data/skills.json').then(function (d) {
    if (stackEl) stackEl.innerHTML = (d.stack || []).map(function (g) {
      return '<div class="group"><h4>' + esc(g.group) + '</h4><ul>' + (g.items || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    if (roadEl) roadEl.innerHTML = (d.roadmap || []).map(function (p) {
      return '<div class="phase' + (p.current ? ' now' : '') + '"><span class="mono">' + esc(p.phase) + '</span>' +
        '<h3>' + esc(p.title) + (p.current ? '<span class="badge">NOW</span>' : '') + '</h3>' +
        '<ul>' + (p.items || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
  }).catch(function () { showLoadError(stackEl || roadEl); });
}

// ---------- Single project page (project.html?p=slug) ----------
var detail = document.getElementById('project-detail');
if (detail) {
  var slug = new URLSearchParams(location.search).get('p');
  getJSON('data/projects.json').then(function (d) {
    var p = (d.projects || []).filter(function (x) { return x.slug === slug; })[0];
    if (!p) { detail.innerHTML = '<p class="lead">Project not found. <a class="back" href="projects.html">← All projects</a></p>'; return; }
    document.title = p.title + ' — Catherine Maponya';
    detail.innerHTML =
      '<a class="back" href="projects.html">← All projects</a>' +
      '<span class="mono">' + esc(p.category) + '</span>' +
      '<h1>' + esc(p.title) + '</h1>' +
      '<p class="lead">' + esc(p.summary) + '</p>' +
      '<div class="detail-cover ' + (TONE[p.category] || 't-sql') + '">' + artHTML(p) + '</div>' +
      '<div class="detail-grid"><div>' +
        '<h2 class="detail-h">About the project</h2><p class="detail-text">' + esc(p.description || p.summary) + '</p>' +
        ((p.highlights || []).length ? '<h2 class="detail-h">Highlights</h2><ul class="detail-list">' + p.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '') +
      '</div><aside class="detail-side"><span class="mono">Tools &amp; technologies</span>' +
        '<div class="tags">' + (p.tools || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
        (p.github ? '<a class="btn btn-dark" href="' + esc(p.github) + '" target="_blank">GitHub repository ↗</a>' : '') +
        (p.live ? '<a class="btn btn-line" href="' + esc(p.live) + '" target="_blank">Live dashboard ↗</a>' : '') +
      '</aside></div>';
  }).catch(function () { showLoadError(detail); });
}

// ---------- Footer year ----------
document.querySelectorAll('.year').forEach(function (el) { el.textContent = new Date().getFullYear(); });

// ---------- Contact form (sends to Netlify Forms without leaving the page) ----------
var form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var status = document.getElementById('form-status'), btn = form.querySelector('button');
    btn.disabled = true; btn.textContent = 'Sending…'; status.className = 'form-status'; status.textContent = '';
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
      .then(function (r) {
        if (!r.ok) throw new Error();
        form.reset(); status.className = 'form-status ok'; status.textContent = '✓ Thanks! Your message was sent. I\'ll get back to you soon.';
      })
      .catch(function () { status.className = 'form-status err'; status.textContent = 'Something went wrong. Please email me directly at crmaponya@gmail.com.'; })
      .finally(function () { btn.disabled = false; btn.textContent = 'Send message →'; });
  });
}

// ---------- Websites slideshow (home page, content from data/websites.json) ----------
var track = document.getElementById('slider-track');
if (track) {
  getJSON('data/websites.json').then(function (d) {
    var sites = d.websites || [], i = 0, timer;
    var dots = document.getElementById('slider-dots');
    if (!sites.length) { document.getElementById('web-design').style.display = 'none'; return; }
    track.innerHTML = sites.map(function (s) {
      var host = (s.url || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
      return '<article class="slide">' +
        '<div class="slide-visual">' +
          '<a class="browser" href="' + esc(s.url) + '" target="_blank" rel="noreferrer"><div class="browser-bar"><i></i><i></i><i></i><span>' + esc(host) + '</span></div>' +
          '<img src="' + esc(s.image) + '" alt="' + esc(s.title) + ' website" loading="lazy"></a>' +
          (s.image_mobile ? '<div class="phone"><img src="' + esc(s.image_mobile) + '" alt="' + esc(s.title) + ' on a phone" loading="lazy"></div>' : '') +
        '</div>' +
        '<div class="slide-info">' +
          '<span class="slide-type">' + esc(s.type || 'Personal project') + (s.year ? ' · ' + esc(s.year) : '') + '</span>' +
          '<h3>' + esc(s.title) + '</h3><p>' + esc(s.summary) + '</p>' +
          '<div class="tags">' + (s.tools || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
          '<div class="slide-actions"><a class="btn btn-dark" href="' + esc(s.url) + '" target="_blank" rel="noreferrer">Visit site ↗</a>' +
          (s.repo ? '<a class="btn btn-line" href="' + esc(s.repo) + '" target="_blank" rel="noreferrer">View code ↗</a>' : '') + '</div>' +
        '</div></article>';
    }).join('');
    dots.innerHTML = sites.map(function (s, n) { return '<button aria-label="Show ' + esc(s.title) + '"></button>'; }).join('');
    function go(n) {
      i = (n + sites.length) % sites.length;
      track.style.transform = 'translateX(-' + (i * 100) + '%)';
      dots.querySelectorAll('button').forEach(function (b, k) { b.classList.toggle('on', k === i); });
    }
    function play() { stop(); if (sites.length > 1) timer = setInterval(function () { go(i + 1); }, 6000); }
    function stop() { clearInterval(timer); }
    document.getElementById('slider-prev').onclick = function () { go(i - 1); play(); };
    document.getElementById('slider-next').onclick = function () { go(i + 1); play(); };
    dots.querySelectorAll('button').forEach(function (b, k) { b.onclick = function () { go(k); play(); }; });
    var slider = document.getElementById('web-slider');
    slider.addEventListener('mouseenter', stop); slider.addEventListener('mouseleave', play);
    var x0 = null;
    slider.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    slider.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; play(); });
    if (sites.length < 2) document.querySelector('.slider-controls').style.display = 'none';
    go(0); play();
  }).catch(function () { showLoadError(track); });
}

// ---------- Phone menu ----------
var menuBtn = document.querySelector('.menu-btn'), menu = document.getElementById('site-menu');
if (menuBtn && menu) {
  menuBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); } });
}
