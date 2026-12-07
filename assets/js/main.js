/* Justin Früh — site behaviour. No dependencies. */
(function () {
  'use strict';

  /* ---------- Method slides (Master Deck) ---------- */
  var SLIDES = [
    { src: 'deck-05', d: 'Operating model', t: 'One operating model, four connected disciplines', s: 'Each discipline answers one question and hands its outputs to the next.' },
    { src: 'deck-10', d: 'Intelligence', t: 'Map the core market and its adjacencies', s: 'One picture to frame every where-to-play discussion.' },
    { src: 'deck-12', d: 'Intelligence', t: "Predict the competitive set from the buyer's path", s: 'Company size → testing maturity → who owns testing: each path leads to a different shortlist.' },
    { src: 'deck-14', d: 'Intelligence', t: 'A customer advisory board run as a research protocol', s: 'The value is in the rigour of the read-out, not in the meeting itself.' },
    { src: 'deck-17', d: 'Advisory', t: 'One brief format for every executive question', s: 'Same skeleton whether the topic is a market, a pricing model or a technology.' },
    { src: 'deck-21', d: 'Strategy', t: 'From signals to bets: the strategy chain', s: 'Six steps, each with its own tool, each feeding the next.' },
    { src: 'deck-25', d: 'Strategy', t: 'Scope each move: a light entry vs a full entry', s: 'Before saying "we enter market X", define what each would contain.' },
    { src: 'strategy-canvas', d: 'Strategy', t: "Score the offer against each persona's jobs", s: 'A strategy canvas per team (0–4); the average becomes a coverage index.' },
    { src: 'deck-34', d: 'Product marketing', t: 'The positioning playbook in seven steps', s: 'Align everyone on ICPs and positioning, equip sales, onboard and teach.' },
    { src: 'deck-35', d: 'Product marketing', t: 'Define the ICP: fit, partial fit, no fit', s: 'Attributes that play for or against us, then a fit grid per testing-ownership model.' },
    { src: 'deck-36', d: 'Product marketing', t: 'One persona template, applied to every team', s: 'Eight blocks, from profile to a coverage score, so teams can be compared.' },
    { src: 'deck-37', d: 'Product marketing', t: 'Value proposition canvas, then the executive layer', s: 'Persona-level value maps roll up into three outcome pillars for the buyer.' },
    { src: 'deck-38', d: 'Product marketing', t: 'When a capability commoditises, differentiate on how', s: 'Messaging arc used for AI features: reveal the commodity, then name the difference.' },
    { src: 'deck-40', d: 'Product marketing', t: 'Qualify with weights, hand off with clear owners', s: 'A short weighted questionnaire tells sales which ICP a lead is and how hot it is.' },
    { src: 'deck-41', d: 'Product marketing', t: 'Launch plan: stage, tier and channels for every release', s: 'The size of the launch decides the channels used.' },
    { src: 'deck-42', d: 'Product marketing', t: 'Enablement: one feature card, the same every time', s: 'Problem first, then what a seller needs: when, where, for whom, at what price.' },
    { src: 'deck-43', d: 'Product marketing', t: 'Field-ready answers: objections and success metrics', s: 'Prepare the reframe before the objection, and measure outcomes, not activity.' }
  ];

  var gallery = document.getElementById('gallery');
  if (gallery) {
    SLIDES.forEach(function (sl) {
      var b = document.createElement('button');
      b.className = 'slide';
      b.type = 'button';
      b.setAttribute('data-lightbox', 'assets/img/' + sl.src + '.webp');
      b.setAttribute('data-caption', sl.t + ' · ' + sl.s);
      b.setAttribute('data-group', 'methods');
      b.innerHTML =
        '<img src="assets/img/' + sl.src + '.webp" alt="Slide: ' + sl.t.replace(/"/g, '&quot;') + '" loading="lazy" width="1600" height="900">' +
        '<div><span class="tag ' + tagClass(sl.d) + '">' + sl.d + '</span><b>' + sl.t + '</b><small>' + sl.s + '</small></div>';
      gallery.appendChild(b);
    });
    document.querySelectorAll('[data-scroll]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var dir = Number(btn.getAttribute('data-scroll'));
        gallery.scrollBy({ left: dir * Math.max(gallery.clientWidth * 0.85, 300), behavior: 'smooth' });
      });
    });
  }
  function tagClass(d) {
    return { 'Intelligence': 'ci', 'Advisory': 'adv', 'Strategy': 'strat', 'Product marketing': 'pmm', 'Operating model': 'strat' }[d] || 'strat';
  }

  /* ---------- Depth map dots ---------- */
  document.querySelectorAll('.depth td[data-l]').forEach(function (td) {
    var l = Number(td.getAttribute('data-l'));
    if (l === 0) { td.innerHTML = '<span class="dots" aria-label="not claimed"><span class="off">—</span></span>'; return; }
    var html = '';
    for (var i = 0; i < 3; i++) html += '<span class="' + (i < l ? 'on' : 'off') + '">●</span>';
    var old = td.hasAttribute('data-old');
    var label = ['', 'informed', 'working', 'core'][l] + (old ? ', before 2021' : '');
    td.innerHTML = '<span class="dots" role="img" aria-label="' + label + '">' + html + (old ? '<sup>°</sup>' : '') + '</span>';
  });

  /* ---------- Case-study filters ---------- */
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('#cards .card');
  var chevs = document.querySelectorAll('.chev');

  function applyFilter(f) {
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-filter') === f)); });
    chevs.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-d') === f)); });
    cards.forEach(function (card) {
      var ds = (card.getAttribute('data-d') || '').split(' ');
      card.classList.toggle('hidden', f !== 'all' && ds.indexOf(f) === -1);
    });
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () { applyFilter(c.getAttribute('data-filter')); });
  });
  chevs.forEach(function (c) {
    c.addEventListener('click', function () {
      applyFilter(c.getAttribute('data-d'));
      document.getElementById('work').scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Expand a case ---------- */
  document.querySelectorAll('button.more').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.card');
      var open = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.firstChild.nodeValue = open ? 'Close the case ' : 'Read the case ';
      if (open) card.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'nearest' });
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  var lbCap = lb.querySelector('.cap');
  var group = [];
  var idx = 0;
  var lastFocus = null;

  function show(i) {
    idx = (i + group.length) % group.length;
    var el = group[idx];
    lbImg.src = el.getAttribute('data-lightbox');
    lbImg.alt = el.getAttribute('data-caption') || '';
    lbCap.textContent = el.getAttribute('data-caption') || '';
    var multi = group.length > 1;
    lb.querySelector('.prev').style.display = multi ? '' : 'none';
    lb.querySelector('.next').style.display = multi ? '' : 'none';
  }
  function openLb(el) {
    var g = el.getAttribute('data-group');
    group = g ? Array.prototype.slice.call(document.querySelectorAll('[data-group="' + g + '"]')) : [el];
    lastFocus = document.activeElement;
    show(group.indexOf(el));
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lb.querySelector('.close').focus();
  }
  function closeLb() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-lightbox]');
    if (el && !lb.contains(el)) { e.preventDefault(); openLb(el); }
  });
  document.querySelectorAll('[data-lightbox][role="button"]').forEach(function (el) {
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(el); } });
  });
  lb.querySelector('.close').addEventListener('click', closeLb);
  lb.querySelector('.prev').addEventListener('click', function () { show(idx - 1); });
  lb.querySelector('.next').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft' && group.length > 1) show(idx - 1);
    if (e.key === 'ArrowRight' && group.length > 1) show(idx + 1);
  });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- Scroll spy ---------- */
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navAnchors.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navAnchors.forEach(function (a) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec) spy.observe(sec);
    });

    /* Reveal on scroll */
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rev.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { rev.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Email (assembled to limit scraping) ---------- */
  var u = 'justin.fruh', dom = 'gmail.com';
  var mail = document.getElementById('email-link');
  if (mail) {
    mail.href = 'mailto:' + u + '@' + dom;
    document.getElementById('email-text').textContent = u + '@' + dom;
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  function prefersReduced() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
})();
