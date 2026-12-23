'use strict';
/* Website_creator core: renders header, menu and homepage from data.json.
   Branding comes from data only — nothing about a specific business is
   hard-coded here. Preview drafts arrive via sessionStorage from admin. */
(function () {
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function youtubeId(url) {
    var m = String(url || '').match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : '';
  }
  function applyBranding(data) {
    var b = data.business || {}, c = b.colours || {}, f = b.fonts || {};
    var root = document.documentElement.style;
    if (c.headerBackground) root.setProperty('--header-bg', c.headerBackground);
    if (c.headerText) root.setProperty('--header-text', c.headerText);
    if (c.pageBackground) root.setProperty('--page-bg', c.pageBackground);
    if (c.bodyText) root.setProperty('--body-text', c.bodyText);
    if (f.heading) root.setProperty('--heading-font', f.heading);
    if (f.body) root.setProperty('--body-font', f.body);
    document.body.classList.toggle('mobile-logo', b.mobileHeaderStyle === 'logo' && !!b.logo);
    var name = document.getElementById('businessName');
    if (name) name.textContent = b.name || '';
    var circle = document.getElementById('logoCircle');
    if (circle) circle.innerHTML = b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : '';
    var rect = document.getElementById('logoRect');
    if (rect) { rect.src = b.logo || ''; rect.alt = b.name || ''; }
  }
  function visiblePages(data) {
    return (data.pages || []).filter(function (p) { return p.visible !== false; });
  }
  function renderMenu(data) {
    var menu = document.getElementById('siteMenu');
    if (!menu) return;
    menu.innerHTML = visiblePages(data).map(function (p) {
      var label = (p.labelLines && p.labelLines.length)
        ? p.labelLines.map(esc).join('<br>') : esc(p.label);
      return '<a href="' + esc(p.file) + '">' + label + '</a>';
    }).join('');
    var btn = document.getElementById('menuButton');
    if (btn) btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  function renderSeo(data, pageId) {
    var page = (data.pages || []).filter(function (p) { return p.id === pageId; })[0];
    if (!page || !page.seo) return;
    document.title = page.seo.title || document.title;
    var set = function (sel, val) { var el = document.querySelector(sel); if (el && val) el.setAttribute('content', val); };
    set('meta[name="description"]', page.seo.description);
    set('meta[property="og:title"]', page.seo.title);
    set('meta[property="og:description"]', page.seo.description);
    set('meta[property="og:image"]', page.seo.sharePicture);
  }
  function renderHomepage(data) {
    var home = data.homepage || {}, o = home.overlay || {};
    var media = document.getElementById('heroMedia');
    if (media) {
      var id = youtubeId(home.videoUrl);
      if (id) {
        media.innerHTML = '<iframe title="Background video" allow="autoplay; encrypted-media" ' +
          'src="https://www.youtube-nocookie.com/embed/' + esc(id) +
          '?autoplay=1&mute=1&loop=1&playlist=' + esc(id) + '&controls=0&playsinline=1&rel=0"></iframe>';
      } else if (home.videoUrl) {
        media.innerHTML = '<video autoplay muted loop playsinline src="' + esc(home.videoUrl) + '"></video>';
      } else {
        media.innerHTML = ''; /* placeholder gradient shows until a video is set in admin */
      }
    }
    var overlay = document.getElementById('heroOverlay');
    if (overlay) {
      overlay.className = 'hero-overlay pos-' + (['top', 'centre', 'bottom'].indexOf(o.position) >= 0 ? o.position : 'centre');
      overlay.style.color = o.colour || '';
      overlay.style.fontFamily = o.font || '';
    }
    var setText = function (id, val) { var el = document.getElementById(id); if (el) el.textContent = val || ''; };
    setText('overlayEyebrow', o.eyebrow);
    setText('overlayHeadline', o.headline);
    setText('overlaySubtext', o.subtext);
    var headline = document.getElementById('overlayHeadline');
    if (headline && o.size) headline.style.fontSize = o.size;
    var byId = {};
    visiblePages(data).forEach(function (p) { byId[p.id] = p; });
    var buttons = document.getElementById('homeButtons');
    if (buttons) {
      buttons.innerHTML = (home.buttons || []).filter(function (id) { return byId[id]; })
        .map(function (id) {
          var p = byId[id];
          return '<a href="' + esc(p.file) + '">' + esc(p.label) + '</a>';
        }).join('');
    }
  }
  function render(data) {
    applyBranding(data);
    renderMenu(data);
    renderSeo(data, document.body.getAttribute('data-page') || 'home');
    if (document.getElementById('heroOverlay')) renderHomepage(data);
  }
  var preview = null;
  try {
    if (/[?&]preview=1/.test(location.search)) {
      preview = JSON.parse(sessionStorage.getItem('wc_preview_data') || 'null');
    }
  } catch (e) { preview = null; }
  if (preview) { render(preview); return; }
  fetch('data.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('data.json ' + r.status); return r.json(); })
    .then(render)
    .catch(function (err) {
      var el = document.getElementById('overlaySubtext');
      if (el) el.textContent = 'This page could not load its settings (data.json).';
      if (window.console) console.error(err);
    });
})();
