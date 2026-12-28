const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks?.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(navLinks?.classList.contains('open')));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.classList.remove('active');
    navLinks?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Single bottom nav: inside the app WebView the app already shows its own
// bottom bar, so hide the website bar (#as-bottom) there. In a normal
// browser keep one compact bar with a short one-line market label.
(function () {
  var ua = navigator.userAgent || '';
  var q = new URLSearchParams(location.search);
  var flagged = q.get('app') === '1' || q.get('inapp') === '1' ||
    /^(app|webview)$/i.test(q.get('source') || '');
  var inApp = flagged ||
    /;\s*wv\)/i.test(ua) ||
    !!window.ReactNativeWebView || !!window.flutter_inappwebview ||
    !!window.Android || !!window.Capacitor ||
    (window.matchMedia && matchMedia('(display-mode: standalone)').matches) ||
    navigator.standalone === true ||
    (/iPhone|iPad|iPod/.test(ua) && !/Safari\//.test(ua));
  try {
    if (flagged) sessionStorage.setItem('as-in-app', '1');
    if (sessionStorage.getItem('as-in-app') === '1') inApp = true;
  } catch (e) {}
  if (inApp) document.documentElement.classList.add('as-in-app');

  var style = document.createElement('style');
  style.textContent =
    'html.as-in-app #as-bottom{display:none!important}' +
    'html.as-in-app body{padding-bottom:0!important}' +
    '#as-bottom a{min-width:0!important;padding:6px 2px!important}' +
    '#as-bottom a span{white-space:nowrap!important;overflow:hidden;' +
    'text-overflow:ellipsis;max-width:100%}' +
    '#as-bottom a span:last-child{font-size:12px!important;line-height:1.2!important}' +
    '@media(max-width:480px){#as-bottom{padding-bottom:env(safe-area-inset-bottom)!important}' +
    'body{padding-bottom:calc(68px + env(safe-area-inset-bottom))!important}' +
    'html.as-in-app body{padding-bottom:0!important}}';
  document.head.appendChild(style);

  function fix() {
    var nav = document.getElementById('as-bottom');
    if (!nav) return false;
    var market = nav.querySelector('#used-devices-btn') ||
      nav.querySelector('a[href="#used-devices"]');
    if (market) {
      var en = false;
      try { en = localStorage.getItem('auto-sudan-lang') === 'en'; } catch (e) {}
      var label = en ? 'Market' : 'السوق';
      var spans = market.querySelectorAll('span');
      if (!(spans.length === 2 && spans[0].textContent === '🛒' &&
            spans[1].textContent === label)) {
        market.innerHTML = '<span>🛒</span><span>' + label + '</span>';
        var full = en ? 'Devices & Programs Market' : 'سوق الأجهزة والبرامج';
        market.setAttribute('aria-label', full);
        market.title = full;
      }
    }
    if (inApp) {
      var langBtn = document.querySelector('button[data-l]');
      var pill = langBtn && langBtn.parentElement;
      if (pill) pill.style.bottom = 'calc(14px + env(safe-area-inset-bottom))';
    }
    return true;
  }

  // script.js runs before the inline script that builds #as-bottom, so
  // watch for it, then keep watching it (language toggle rewrites label).
  var navObserver = new MutationObserver(function () { fix(); });
  var docObserver = new MutationObserver(function () {
    if (fix()) {
      docObserver.disconnect();
      navObserver.observe(document.getElementById('as-bottom'),
        { childList: true, subtree: true, characterData: true });
    }
  });
  docObserver.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', fix);
  fix();
})();
