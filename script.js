(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const setMenuOpen = (open) => {
    if (!nav || !toggle) return;
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle?.addEventListener('click', () => {
    const isOpen = nav?.classList.contains('open');
    setMenuOpen(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) {
      setMenuOpen(false);
      toggle?.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!nav?.classList.contains('open')) return;
    const target = event.target;
    if (target instanceof Node && !nav.contains(target) && !toggle?.contains(target)) {
      setMenuOpen(false);
    }
  });

  // Scroll-spy for active navigation link
  const updateActiveNav = () => {
    const scrollMarker = window.scrollY + 130;
    let currentId = sections[0]?.id || 'home';

    for (const section of sections) {
      if (section.offsetTop <= scrollMarker) {
        currentId = section.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
      currentId = sections[sections.length - 1]?.id || currentId;
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      link.classList.toggle('active', targetId === currentId);
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Reveal animations and progress bar fills
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const progressBars = Array.from(document.querySelectorAll('.progress-fill'));

  const fillBars = (scope = document) => {
    scope.querySelectorAll('.progress-fill').forEach((bar) => {
      const width = bar.getAttribute('data-width');
      if (width) {
        bar.style.width = `${width}%`;
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          fillBars(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
    progressBars.forEach((bar) => {
      const width = bar.getAttribute('data-width');
      if (width) bar.style.width = `${width}%`;
    });
  }

  // Ensure hero elements are visible immediately on initial load
  document.querySelectorAll('#home .reveal').forEach((el) => el.classList.add('visible'));

  // Interactive category filter for Tools & Technical Skills
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const toolCards = Array.from(document.querySelectorAll('.tool-card'));

  const updateToolGridSpans = () => {
    const visibleCards = toolCards.filter((card) => !card.classList.contains('hidden'));
    visibleCards.forEach((card) => card.classList.remove('span-half'));

    const remainder = visibleCards.length % 3;
    if (remainder === 2) {
      visibleCards.slice(-2).forEach((card) => card.classList.add('span-half'));
    } else if (remainder === 1 && visibleCards.length >= 4) {
      visibleCards.slice(-2).forEach((card) => card.classList.add('span-half'));
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter') || 'all';

      filterButtons.forEach((btn) => btn.classList.toggle('active', btn === button));

      toolCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const visible = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !visible);
      });

      updateToolGridSpans();
      fillBars(document.getElementById('tools') || document);
    });
  });

  updateToolGridSpans();

  // Copy email button
  const copyBtn = document.querySelector('.copy-email-btn');
  const copyStatus = document.querySelector('.copy-status');

  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email');
    if (!email) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      if (copyStatus) {
        copyStatus.textContent = 'Email copied!';
        setTimeout(() => {
          copyStatus.textContent = '';
        }, 2500);
      }
    } catch {
      if (copyStatus) {
        copyStatus.textContent = email;
      }
    }
  });
})();
