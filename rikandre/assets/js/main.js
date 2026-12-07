/* ==========================================================================
   Rikandre Media — Homepage behaviour
   ========================================================================== */

(function () {
  'use strict';

  (function headerSurface() {
    const header = document.getElementById('site-header');
    const hero = document.querySelector('.hero');
    if (!header || !hero) return;

    let queued = false;
    function apply() {
      queued = false;
      const threshold = Math.max(hero.offsetHeight - header.offsetHeight, 80);
      header.dataset.scrolled = window.scrollY > threshold ? 'true' : 'false';
    }
    function onScroll() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(apply);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    apply();
  })();

  (function mobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const panel = document.getElementById('mobile-nav');
    const label = document.getElementById('nav-toggle-label');
    const header = document.getElementById('site-header');
    if (!toggle || !panel || !label) return;

    const DESKTOP = window.matchMedia('(min-width: 64rem)');

    function focusable() {
      return Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter(
        (el) => el.offsetParent !== null
      );
    }

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      panel.dataset.open = String(open);
      panel.setAttribute('aria-hidden', String(!open));
      if (open) panel.removeAttribute('inert');
      else panel.setAttribute('inert', '');
      document.body.dataset.navOpen = String(open);
      label.textContent = open ? 'Close' : 'Menu';
      if (header) header.dataset.navOpen = String(open);
      if (open) {
        const first = focusable()[0];
        if (first) first.focus();
      }
    }

    function close(returnFocus) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      setOpen(false);
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    panel.addEventListener('click', function (event) {
      if (event.target.closest('a[href]')) close(false);
    });

    document.addEventListener('keydown', function (event) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (event.key === 'Escape') {
        close(true);
        return;
      }
      if (event.key === 'Tab') {
        const items = focusable();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    DESKTOP.addEventListener('change', function (e) {
      if (e.matches) close(false);
    });
  })();

  (function reveals() {
    const nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((n) => n.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    nodes.forEach((n) => io.observe(n));
  })();

  (function heroReady() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    requestAnimationFrame(() => hero.classList.add('is-ready'));
  })();

  (function gallery() {
    const root = document.getElementById('gallery');
    if (!root) return;

    const filters = root.querySelectorAll('[data-gallery-filter]');
    const items = Array.from(root.querySelectorAll('[data-category]'));
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    if (!lightbox || !lightboxImg || !closeBtn) return;

    let activeFilter = 'all';
    let visible = items.slice();
    let index = 0;
    let lastFocus = null;

    function applyFilter(value) {
      activeFilter = value;
      filters.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-gallery-filter') === value));
      });
      visible = [];
      items.forEach((item) => {
        const cats = (item.getAttribute('data-category') || '').split(/\s+/);
        const show = value === 'all' || cats.includes(value);
        item.hidden = !show;
        if (show) visible.push(item);
      });
    }

    filters.forEach((btn) => {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-gallery-filter'));
      });
    });

    function openAt(i) {
      if (!visible.length) return;
      index = (i + visible.length) % visible.length;
      const img = visible[index].querySelector('img');
      if (!img) return;
      lastFocus = document.activeElement;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt || '';
      lightbox.dataset.open = 'true';
      lightbox.setAttribute('aria-hidden', 'false');
      lightbox.removeAttribute('inert');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      lightbox.dataset.open = 'false';
      lightbox.setAttribute('aria-hidden', 'true');
      lightbox.setAttribute('inert', '');
      lightboxImg.removeAttribute('src');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    items.forEach((item, i) => {
      const btn = item.querySelector('button');
      if (!btn) return;
      btn.addEventListener('click', function () {
        const idx = visible.indexOf(item);
        openAt(idx >= 0 ? idx : i);
      });
    });

    closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });
    if (prevBtn) prevBtn.addEventListener('click', () => openAt(index - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => openAt(index + 1));

    document.addEventListener('keydown', function (e) {
      if (lightbox.dataset.open !== 'true') return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') openAt(index - 1);
      if (e.key === 'ArrowRight') openAt(index + 1);
    });

    applyFilter('all');
  })();

  (function mailtoForm() {
    const form = document.getElementById('enquiry-form');
    if (!form) return;

    const status = document.getElementById('form-status');
    const fields = ['name', 'email', 'shoot', 'date', 'message'];

    function setInvalid(id, invalid) {
      const wrap = form.querySelector('[data-field="' + id + '"]');
      if (wrap) wrap.dataset.invalid = String(invalid);
    }

    function validate() {
      let ok = true;
      fields.forEach((id) => {
        const el = form.elements[id];
        if (!el) return;
        const missing = el.required && !String(el.value || '').trim();
        const badEmail =
          id === 'email' && el.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
        const invalid = Boolean(missing || badEmail);
        setInvalid(id, invalid);
        if (invalid) ok = false;
      });
      return ok;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validate()) {
        if (status) {
          status.dataset.state = 'error';
          status.textContent = 'Please complete the required fields.';
        }
        const firstBad = form.querySelector('[data-invalid="true"] input, [data-invalid="true"] select, [data-invalid="true"] textarea');
        if (firstBad) firstBad.focus();
        return;
      }

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const shoot = form.elements.shoot.value.trim();
      const date = form.elements.date.value.trim();
      const message = form.elements.message.value.trim();

      const subject = encodeURIComponent('Aruba photoshoot enquiry — ' + shoot);
      const body = encodeURIComponent(
        [
          'Name: ' + name,
          'Email: ' + email,
          'Type of shoot: ' + shoot,
          'Preferred date: ' + (date || 'Not specified'),
          '',
          message,
        ].join('\n')
      );

      if (status) {
        status.dataset.state = 'success';
        status.textContent =
          'Opening your email app with the enquiry. If nothing opens, email rikandre.media@gmail.com directly.';
      }

      window.location.href = 'mailto:rikandre.media@gmail.com?subject=' + subject + '&body=' + body;
    });
  })();

  /* Interactive process steps (tablist) */
  (function processBoard() {
    const board = document.querySelector('[data-process-board]');
    if (!board) return;

    const tabs = Array.from(board.querySelectorAll('[data-process-tab]'));
    const panels = Array.from(board.querySelectorAll('[data-process-panel]'));
    if (!tabs.length || !panels.length) return;

    function activate(id, focusTab) {
      tabs.forEach((tab) => {
        const on = tab.getAttribute('data-process-tab') === id;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach((panel) => {
        const on = panel.getAttribute('data-process-panel') === id;
        panel.hidden = !on;
      });
      if (focusTab) {
        const active = tabs.find((t) => t.getAttribute('data-process-tab') === id);
        if (active) active.focus();
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', function () {
        activate(tab.getAttribute('data-process-tab'), false);
      });

      tab.addEventListener('keydown', function (event) {
        const index = tabs.indexOf(tab);
        let next = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          next = tabs[(index + 1) % tabs.length];
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          next = tabs[(index - 1 + tabs.length) % tabs.length];
        } else if (event.key === 'Home') {
          next = tabs[0];
        } else if (event.key === 'End') {
          next = tabs[tabs.length - 1];
        }
        if (!next) return;
        event.preventDefault();
        activate(next.getAttribute('data-process-tab'), true);
      });
    });

    activate('1', false);
  })();

  /* Testimonials slider */
  (function quotesSlider() {
    const root = document.querySelector('[data-quotes-slider]');
    if (!root) return;

    const track = root.querySelector('[data-quotes-track]');
    const slides = Array.from(root.querySelectorAll('[data-quotes-slide]'));
    const prevBtn = root.querySelector('[data-quotes-prev]');
    const nextBtn = root.querySelector('[data-quotes-next]');
    const dotsWrap = root.querySelector('[data-quotes-dots]');
    if (!track || !slides.length || !prevBtn || !nextBtn || !dotsWrap) return;

    let index = 0;
    let perView = 1;

    function calcPerView() {
      if (window.matchMedia('(min-width: 64rem)').matches) return 3;
      if (window.matchMedia('(min-width: 48rem)').matches) return 2;
      return 1;
    }

    function maxIndex() {
      return Math.max(0, slides.length - perView);
    }

    function equalizeHeights() {
      slides.forEach((slide) => {
        slide.style.height = 'auto';
      });
      let tallest = 0;
      slides.forEach((slide) => {
        tallest = Math.max(tallest, slide.offsetHeight);
      });
      if (tallest > 0) {
        slides.forEach((slide) => {
          slide.style.height = tallest + 'px';
        });
      }
    }

    function renderDots() {
      const count = maxIndex() + 1;
      dotsWrap.innerHTML = '';
      for (let i = 0; i < count; i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'quotes-slider__dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Go to testimonials group ' + (i + 1));
        dot.setAttribute('aria-selected', String(i === index));
        dot.addEventListener('click', function () {
          goTo(i);
        });
        dotsWrap.appendChild(dot);
      }
    }

    function update() {
      const slide = slides[0];
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const step = slide.getBoundingClientRect().width + gap;
      track.style.transform = 'translateX(' + -(index * step) + 'px)';
      prevBtn.disabled = index <= 0;
      nextBtn.disabled = index >= maxIndex();
      const controls = root.querySelector('.quotes-slider__controls');
      if (controls) controls.hidden = maxIndex() === 0;
      Array.from(dotsWrap.children).forEach((dot, i) => {
        dot.setAttribute('aria-selected', String(i === index));
      });
    }

    function goTo(next) {
      index = Math.max(0, Math.min(next, maxIndex()));
      update();
    }

    function refresh() {
      perView = calcPerView();
      if (index > maxIndex()) index = maxIndex();
      equalizeHeights();
      renderDots();
      update();
    }

    prevBtn.addEventListener('click', function () {
      goTo(index - 1);
    });
    nextBtn.addEventListener('click', function () {
      goTo(index + 1);
    });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(index + 1);
      }
    });

    let startX = 0;
    let deltaX = 0;
    let dragging = false;

    track.addEventListener(
      'touchstart',
      function (event) {
        if (!event.touches[0]) return;
        dragging = true;
        startX = event.touches[0].clientX;
        deltaX = 0;
      },
      { passive: true }
    );

    track.addEventListener(
      'touchmove',
      function (event) {
        if (!dragging || !event.touches[0]) return;
        deltaX = event.touches[0].clientX - startX;
      },
      { passive: true }
    );

    track.addEventListener('touchend', function () {
      if (!dragging) return;
      dragging = false;
      if (Math.abs(deltaX) > 40) {
        goTo(deltaX < 0 ? index + 1 : index - 1);
      }
    });

    window.addEventListener('resize', function () {
      window.requestAnimationFrame(refresh);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }
    refresh();
  })();
})();
