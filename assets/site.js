/* The Grapevine Institute: page behavior (no libraries).
   Home: hero slideshow. Bulletin Board: pioneer index and folder tabs. Donations: gift widget. */

(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Home: hero slideshow ---------- */
  var hero = document.querySelector('.hero');
  if (hero) {
    var slides = Array.prototype.slice.call(hero.querySelectorAll('.slide'));
    var dots = Array.prototype.slice.call(hero.querySelectorAll('.dot'));
    var toggle = hero.querySelector('.ctl');
    var current = 0;
    var paused = reduceMotion;

    function show(k) {
      current = k;
      slides.forEach(function (s, n) { s.setAttribute('data-on', String(n === k)); });
      dots.forEach(function (d, n) { d.setAttribute('aria-current', String(n === k)); });
    }
    function setPaused(p) {
      paused = p;
      toggle.textContent = p ? 'Play' : 'Pause';
      toggle.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
    }
    setPaused(paused);
    toggle.addEventListener('click', function () { setPaused(!paused); });
    dots.forEach(function (d, n) {
      d.addEventListener('click', function () { show(n); setPaused(true); });
    });
    setInterval(function () {
      if (!paused && !document.hidden && slides.length > 1) show((current + 1) % slides.length);
    }, 6500);
  }

  /* ---------- Bulletin Board: pioneer index ---------- */
  var PIONEERS = [
    { surname: 'Garvey', initials: 'MG', name: 'Marcus Garvey', born: '1887', died: '1940', places: 'Jamaica · Harlem, New York',
      bio: 'A Jamaican-born activist, publisher and entrepreneur. He founded the Universal Negro Improvement Association, advocating for the economic independence of the Black diaspora, starting in Jamaica. Recognizing that his work would have the most effective prospects if it included Black American participation, he expanded a chapter of his organization to Harlem, New York. His ideas laid the foundation for widely held theories on Black group economic empowerment.' },
    { surname: 'Overton', initials: 'AO', name: 'Anthony Overton', born: '1865', died: '1957', places: 'Monroe, Louisiana · Chicago, Illinois',
      bio: 'Born into slavery in Monroe, Louisiana, he grew to become an economic giant in Chicago, Illinois. He built a Chicago-based empire that included a cosmetics firm, a bank, The Douglass National Bank, and an insurance company, The Victory Life Insurance Company.' },
    { surname: 'Walker', initials: 'MW', name: 'Maggie Lena Walker', born: '1864', died: '1934', places: 'Richmond, Virginia',
      bio: 'Born in Richmond, Virginia, to a formerly enslaved mother and an Irish immigrant father. She was the first Black woman to charter and serve as president of a bank in the US, the St. Luke Penny Savings Bank, in 1903. She championed Black economic empowerment and women’s rights.' }
  ];
  /* To add a pioneer: add an entry above (keep the list sorted by surname), and add a
     matching <button class="entry"> in bulletin-board.html, in the same position.
     Enable its letter in the A-Z row by swapping that letter's hidden wrapper. */

  var entries = Array.prototype.slice.call(document.querySelectorAll('.entry'));
  var detail = document.querySelector('.detail');
  if (entries.length && detail) {
    var detailIn = detail.querySelector('.detail-in');
    function pick(k) {
      var p = PIONEERS[k];
      entries.forEach(function (e, n) { e.setAttribute('aria-pressed', String(n === k)); });
      detail.querySelector('.thumb').textContent = p.initials;
      detail.querySelector('.place').textContent = p.places;
      detail.querySelector('h3').textContent = p.name;
      var lead = detail.querySelectorAll('.leader span');
      lead[0].textContent = 'Born ' + p.born;
      lead[1].textContent = 'Died ' + p.died;
      var paras = detail.querySelectorAll('.detail-in > p');
      paras[paras.length - 1].textContent = p.bio;
      if (detailIn && !reduceMotion) { detailIn.style.animation = 'none'; void detailIn.offsetWidth; detailIn.style.animation = ''; }
    }
    entries.forEach(function (e, n) { e.addEventListener('click', function () { pick(n); }); });

    var azButtons = Array.prototype.slice.call(document.querySelectorAll('.az button'));
    azButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        var letter = b.textContent.trim();
        var all = letter === 'All';
        azButtons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        entries.forEach(function (e, n) {
          e.hidden = !(all || PIONEERS[n].surname.charAt(0) === letter);
        });
      });
    });
  }

  /* ---------- Bulletin Board: folder tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  if (tabs.length) {
    var panel = document.getElementById('panel-main');
    var views = { 'tab-rep': panel.querySelector('[data-if="showReports"]'), 'tab-end': panel.querySelector('[data-if="showEndorse"]') };
    function select(tab) {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
      Object.keys(views).forEach(function (id) { views[id].hidden = id !== tab.id; });
      panel.setAttribute('aria-labelledby', tab.id);
    }
    tabs.forEach(function (t, n) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
          var next = tabs[(n + (ev.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
          next.focus(); select(next);
        }
      });
    });
  }

  /* ---------- Donations: gift widget ---------- */
  var form = document.querySelector('.form');
  if (form) {
    var freqButtons = Array.prototype.slice.call(form.querySelectorAll('.seg button'));
    var tiers = Array.prototype.slice.call(form.querySelectorAll('.tier'));
    var pers = Array.prototype.slice.call(form.querySelectorAll('.tier-per'));
    var input = document.getElementById('custom-amt');
    var err = form.querySelector('[data-if="showErr"]');
    var summary = form.querySelector('.summary strong');
    var cont = form.querySelector('.summary + .btn');
    var AMOUNTS = [25, 50, 100, 500];
    var state = { monthly: false, tier: 50 };

    function money(n) { return '$' + (Number.isInteger(n) ? n : n.toFixed(2)); }
    function render() {
      var raw = input.value.trim();
      var usingCustom = raw !== '';
      var parsed = Number(raw.replace(/[$,\s]/g, ''));
      var ok = usingCustom && isFinite(parsed) && parsed >= 1;
      var amt = usingCustom ? (ok ? parsed : null) : state.tier;

      freqButtons.forEach(function (b, n) { b.setAttribute('aria-checked', String(n === (state.monthly ? 1 : 0))); });
      tiers.forEach(function (t, n) { t.setAttribute('aria-pressed', String(!usingCustom && AMOUNTS[n] === state.tier)); });
      pers.forEach(function (s) { s.textContent = state.monthly ? 'a month' : ''; });
      input.setAttribute('aria-invalid', String(usingCustom && !ok));
      err.hidden = !(usingCustom && !ok);
      summary.textContent = amt === null ? 'Enter an amount' : money(amt) + (state.monthly ? ' every month' : ' once');
      cont.disabled = amt === null;
      return amt;
    }
    freqButtons.forEach(function (b, n) { b.addEventListener('click', function () { state.monthly = n === 1; render(); }); });
    tiers.forEach(function (t, n) { t.addEventListener('click', function () { state.tier = AMOUNTS[n]; input.value = ''; render(); }); });
    input.addEventListener('input', render);
    cont.addEventListener('click', function () {
      var amt = render();
      if (amt === null) return;
      /* Hand-off to the payment provider goes here, for example:
         window.location.href = 'https://<provider-checkout-url>?amount=' + amt + '&recurring=' + state.monthly; */
    });
    render();
  }
})();
