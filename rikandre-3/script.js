(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const byId = (id) => document.getElementById(id);

  // Mobile navigation
  const menuButton = document.querySelector('.menu-toggle');
  const nav = byId('primary-nav');
  const siteHeader = document.querySelector('.site-header');
  const updateHeader = () => siteHeader?.classList.toggle('is-scrolled', window.scrollY > 18);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  function closeMenu() {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
  }

  menuButton?.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', opening);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  // Hero story selector keeps each source photograph paired with its copy.
  const stories = [
    {
      kicker: 'Aruba, in its own light',
      title: 'Your story,<br><em>in its own<br>light.</em>',
      copy: 'Honest photographs for the moments you came all this way to remember.',
      image: 'assets/hero-eagle-beach.webp',
      alt: 'A couple holding hands as the sun sets over Aruba',
      position: 'center 50%'
    },
    {
      kicker: 'A little time together, in Aruba',
      title: 'Island days,<br><em>your own way.</em>',
      copy: 'Easygoing couples and family sessions, made for being together—not standing still.',
      image: 'assets/couples-family.webp',
      alt: 'A couple enjoying a relaxed walk together by the ocean',
      position: 'center 43%'
    },
    {
      kicker: 'A wedding day by the water',
      title: 'The day you said<br><em>“I do.”</em>',
      copy: 'From an intimate elopement to a resort wedding, keep the moments that made it yours.',
      image: 'assets/wedding-beach.webp',
      alt: 'A newly married couple embracing beneath a flower arch on an Aruba beach',
      position: 'center 42%'
    }
  ];
  const heroPhoto = byId('hero-photo');
  const storyButtons = [...document.querySelectorAll('.story-tab')];
  let currentStory = 0;

  function showStory(index) {
    currentStory = (index + stories.length) % stories.length;
    const story = stories[currentStory];
    byId('hero-kicker').textContent = story.kicker;
    byId('hero-title').innerHTML = story.title;
    byId('hero-copy').textContent = story.copy;
    byId('hero-current').textContent = String(currentStory + 1).padStart(2, '0');

    heroPhoto.classList.add('is-active');
    heroPhoto.src = story.image;
    heroPhoto.alt = story.alt;
    heroPhoto.style.objectPosition = story.position;
    storyButtons.forEach((button, buttonIndex) => {
      const active = buttonIndex === currentStory;
      button.classList.toggle('is-current', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  storyButtons.forEach((button) => button.addEventListener('click', () => showStory(Number(button.dataset.story))));

  // Draggable, swipeable portfolio filmstrip with arrow and keyboard controls.
  const filmstrip = byId('filmstrip');
  const workCards = [...document.querySelectorAll('.work-card')];
  const workCount = byId('work-count');
  const updateWorkCount = () => {
    if (!filmstrip || !workCards.length) return;
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    const left = filmstrip.getBoundingClientRect().left;
    workCards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - left);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    workCount.innerHTML = `${String(nearestIndex + 1).padStart(2, '0')} <b>/</b> ${String(workCards.length).padStart(2, '0')}`;
  };
  const scrollWork = (direction) => {
    if (!filmstrip) return;
    const firstCard = workCards[0];
    const gap = Number.parseFloat(getComputedStyle(filmstrip).gap) || 0;
    const amount = (firstCard?.getBoundingClientRect().width || filmstrip.clientWidth * 0.8) + gap;
    filmstrip.scrollBy({ left: amount * direction, behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
  };
  byId('work-prev')?.addEventListener('click', () => scrollWork(-1));
  byId('work-next')?.addEventListener('click', () => scrollWork(1));
  filmstrip?.addEventListener('scroll', updateWorkCount, { passive: true });
  filmstrip?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); scrollWork(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); scrollWork(-1); }
  });
  let dragStartX = 0;
  let dragStartScroll = 0;
  let dragged = false;
  filmstrip?.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragStartX = event.clientX;
    dragStartScroll = filmstrip.scrollLeft;
    dragged = false;
    filmstrip.classList.add('is-dragging');
    filmstrip.setPointerCapture(event.pointerId);
  });
  filmstrip?.addEventListener('pointermove', (event) => {
    if (!filmstrip.classList.contains('is-dragging')) return;
    const delta = event.clientX - dragStartX;
    if (Math.abs(delta) > 5) dragged = true;
    if (dragged) filmstrip.scrollLeft = dragStartScroll - delta;
  });
  const endDrag = () => filmstrip?.classList.remove('is-dragging');
  filmstrip?.addEventListener('pointerup', endDrag);
  filmstrip?.addEventListener('pointercancel', endDrag);
  workCards.forEach((card) => card.addEventListener('click', (event) => {
    if (dragged) { event.preventDefault(); dragged = false; return; }
    openLightbox(card.dataset.full, card.querySelector('img').alt, card.dataset.caption);
  }));

  // Accessible image viewer for selected work.
  const lightbox = byId('lightbox');
  function openLightbox(src, alt, caption) {
    byId('lightbox-image').src = src;
    byId('lightbox-image').alt = alt;
    byId('lightbox-caption').textContent = caption;
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
  }
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.close());
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  // Service tabs and their matching original photos/copy.
  const services = {
    couples: {
      type: 'Couples & Family', price: 'Packages from $300',
      title: 'Keep the day<br><em>feeling like you.</em>',
      description: 'Beach sessions for couples, families and anniversaries. I’ll help you choose a spot like Eagle Beach, Arashi or Boca Catalina, catch the best light, and keep things easy for everyone—including the little ones. Your photos are edited in true-to-life colors.',
      image: 'assets/couples-family.webp', alt: 'Couple enjoying a relaxed beach session in Aruba'
    },
    weddings: {
      type: 'Weddings', price: 'Packages from $700',
      title: 'Your day, just as<br><em>it unfolded.</em>',
      description: 'From intimate elopements to resort weddings, I know how Aruba’s light, wind and sunset shape the day. I’ll offer direction when it helps and keep the photographs clean, candid and timeless.',
      image: 'assets/wedding-beach.webp', alt: 'Newly married couple embracing beneath a flower arch on the beach'
    },
    proposals: {
      type: 'Proposals', price: 'Packages from $300',
      title: 'Keep the moment<br><em>you asked.</em>',
      description: 'I’ll help plan the timing, location and logistics, arrive early and stay discreet. Once the question is asked, we can make a few photographs together while the excitement is still there.',
      image: 'assets/proposal.webp', alt: 'A couple sharing a proposal on an Aruba beach'
    },
    video: {
      type: 'Videography', price: 'Ask about your date',
      title: 'Hear it. Feel it.<br><em>Live it again.</em>',
      description: 'For couples, proposals and the moments you want to experience again in motion. Video keeps the emotion, movement and atmosphere of your time in Aruba.',
      image: 'assets/videography-poster.webp', alt: 'A proposal message by the ocean, from a Rikandre Media film'
    }
  };
  const serviceTabs = [...document.querySelectorAll('.service-tab')];
  function showService(key) {
    const service = services[key];
    if (!service) return;
    byId('service-type').textContent = service.type;
    byId('service-price').textContent = service.price;
    byId('service-title').innerHTML = service.title;
    byId('service-description').textContent = service.description;
    const image = byId('service-image');
    const serviceVideo = byId('service-video');
    const isVideoService = key === 'video';
    image.hidden = isVideoService;
    serviceVideo.hidden = !isVideoService;
    if (isVideoService) {
      image.style.opacity = '1';
    } else {
      serviceVideo.pause();
      image.style.opacity = '0.25';
      image.onload = () => { image.style.opacity = '1'; };
      image.src = service.image;
      image.alt = service.alt;
    }
    byId('service-panel').setAttribute('aria-labelledby', `tab-${key}`);
    serviceTabs.forEach((tab) => {
      const active = tab.dataset.service === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
  }
  serviceTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => showService(tab.dataset.service));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowLeft') next = (index - 1 + serviceTabs.length) % serviceTabs.length;
      if (event.key === 'ArrowRight') next = (index + 1) % serviceTabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = serviceTabs.length - 1;
      serviceTabs[next].focus();
      showService(serviceTabs[next].dataset.service);
    });
  });

  // Client reviews (exact original quotes and names).
  const reviews = [
    { quote: 'Truly amazing to work with. Highly recommend to anyone traveling to Aruba for engagement or wedding pictures. Thank you!!!', author: 'D’Angelo Tines' },
    { quote: 'We had a wonderful experience with Ricardo! He took our family photos on our Thanksgiving trip to Aruba. We love the finished photos!', author: 'Allison Etzkorn' },
    { quote: 'We met Ricardo through our wedding planner, The Little One Aruba. He exceeded all our expectations, we love our photos and everyone who sees them says the same.', author: 'Nicki France' }
  ];
  let reviewIndex = 0;
  function showReview(index) {
    reviewIndex = (index + reviews.length) % reviews.length;
    byId('review-quote').textContent = reviews[reviewIndex].quote;
    byId('review-author').textContent = reviews[reviewIndex].author;
    byId('review-count').innerHTML = `${String(reviewIndex + 1).padStart(2, '0')} <b>/</b> ${String(reviews.length).padStart(2, '0')}`;
    document.querySelectorAll('.review-dot').forEach((dot, dotIndex) => {
      const active = dotIndex === reviewIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
  }
  byId('review-prev')?.addEventListener('click', () => showReview(reviewIndex - 1));
  byId('review-next')?.addEventListener('click', () => showReview(reviewIndex + 1));
  document.querySelectorAll('.review-dot').forEach((dot) => dot.addEventListener('click', () => showReview(Number(dot.dataset.review))));

  // FAQ: keep one answer open at a time, using native details for keyboard access.
  document.querySelectorAll('.faq-item').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      document.querySelectorAll('.faq-item[open]').forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  // Email-based contact form: a real mailto fallback, with no invented backend.
  const contactForm = byId('contact-form');
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const eventType = String(data.get('event') || '').trim();
    const date = String(data.get('date') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = `Aruba photography inquiry — ${eventType}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Celebration: ${eventType}`,
      `Date in Aruba: ${date || 'Not specified'}`,
      '',
      message || 'I would love to talk about a session.'
    ].join('\n');
    byId('form-status').textContent = 'Your email app is opening with these details ready to review. Press send there to reach Rik.';
    window.location.href = `mailto:rikandre.media@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // Progressive reveal: without IntersectionObserver, content stays visible.
  const revealTargets = document.querySelectorAll('.section-heading, .intro-side, .intro-body, .service-panel, .island-copy, .island-photo, .receive-step, .about-image, .about-copy, .why-card, .review-slider, .faq-item, .contact-heading, .contact-form');
  revealTargets.forEach((element) => element.classList.add('reveal-ready'));
  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  // Very subtle image drift on the large island photograph.
  const islandImage = document.querySelector('.island-photo img');
  let parallaxFrame = 0;
  function updateParallax() {
    parallaxFrame = 0;
    if (!islandImage || prefersReducedMotion.matches || window.innerWidth < 768) return;
    const rect = islandImage.parentElement.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    islandImage.style.transform = `translateY(${(progress - .5) * -14}px) scale(1.035)`;
  }
  window.addEventListener('scroll', () => {
    if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateParallax);
  }, { passive: true });
  window.addEventListener('resize', updateParallax, { passive: true });

  byId('year').textContent = String(new Date().getFullYear());
  updateWorkCount();
})();
