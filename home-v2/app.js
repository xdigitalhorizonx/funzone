/* FunZone USA — Reno · home-v2 · app.js
   Nav state, mobile menu, scroll reveals, Konami "FREE PLAY" easter egg. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- sticky header shadow ---- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- mobile nav ---- */
  var toggle = document.getElementById('navToggle');
  var mobileNav = document.getElementById('mobileNav');
  if (toggle && mobileNav && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileNav.hidden = !open;
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        header.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      }
    });
  }

  /* ---- scroll reveal ---- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---- Konami "FREE PLAY" easter egg ---- */
  var seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  var pos = 0, active = false;
  document.addEventListener('keydown', function (e) {
    var k = e.key;
    var want = seq[pos];
    if (k === want || (want.length === 1 && k.toLowerCase() === want)) {
      pos++;
      if (pos === seq.length) { pos = 0; freePlay(); }
    } else {
      pos = (k === seq[0]) ? 1 : 0;
    }
  });

  function freePlay() {
    if (active) return;
    active = true;
    var crt = document.createElement('div'); crt.className = 'crt'; document.body.appendChild(crt);
    var toast = document.createElement('div');
    toast.className = 'freeplay-toast';
    toast.innerHTML = '<b>FREE PLAY</b>PLAYER 1 · INSERT NO COINS';
    document.body.appendChild(toast);
    document.body.classList.add('freeplay');
    requestAnimationFrame(function () { toast.classList.add('show'); });

    if (!reduce) {
      var coins = ['🪙','🎟️','⭐','🧸','🕹️'];
      for (var i = 0; i < 28; i++) {
        (function (i) {
          var c = document.createElement('span');
          c.className = 'coinrain';
          c.textContent = coins[i % coins.length];
          c.style.left = (Math.random() * 100) + 'vw';
          c.style.animationDuration = (1.8 + Math.random() * 1.6) + 's';
          c.style.animationDelay = (Math.random() * 0.8) + 's';
          document.body.appendChild(c);
          setTimeout(function () { c.remove(); }, 3600);
        })(i);
      }
    }
    setTimeout(end, 6500);
    document.addEventListener('keydown', escEnd);
    function escEnd(e) { if (e.key === 'Escape') end(); }
    function end() {
      document.removeEventListener('keydown', escEnd);
      document.body.classList.remove('freeplay');
      toast.classList.remove('show');
      setTimeout(function () { toast.remove(); crt.remove(); active = false; }, 400);
    }
  }

  /* discoverability wink */
  try {
    console.log('%c🕹️ FunZone cheat detected? %cTry the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A',
      'font-weight:bold;color:#00C2E8', 'color:#FF3FA4');
  } catch (e) {}
})();
