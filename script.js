(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-cta');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');

  // Sticky header shadow on scroll
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile navigation drawer
  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileDrawer.hidden) {
        closeDrawer();
        menuToggle.focus();
      }
    });
  }

  // Expandable Practice Briefs ("Know Your Rights" / "After an Accident")
  const briefToggles = document.querySelectorAll('.brief-toggle');
  briefToggles.forEach((button) => {
    const targetId = button.getAttribute('aria-controls');
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;

    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isOpen));
      panel.hidden = isOpen;
    });
  });

  // Single-active nav highlight based on scroll position
  const sections = ['home', 'practice-areas', 'auto-accidents', 'about', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length && navLinks.length) {
    const updateActiveNav = () => {
      const scrollMarker = window.scrollY + 180;
      let currentId = sections[0].id;

      for (const section of sections) {
        if (section.offsetTop <= scrollMarker) {
          currentId = section.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        currentId = 'contact';
      }

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('is-active', href === `#${currentId}`);
      });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  // Subtle editorial entrance reveal
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.04 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Consultation Form Validation & Mockup Submission Feedback
  const form = document.getElementById('consultation-form');
  const statusEl = document.getElementById('form-status');

  if (form && statusEl) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      statusEl.className = 'form-status';

      const name = form.querySelector('#client-name').value.trim();
      const phone = form.querySelector('#client-phone').value.trim();
      const message = form.querySelector('#client-message').value.trim();

      if (!name || !phone || !message) {
        statusEl.textContent = 'Please complete your name, phone number, and a brief note.';
        statusEl.classList.add('is-error');
        return;
      }

      statusEl.textContent = 'Thank you. Your consultation request has been received — or call 386-405-2928 for immediate assistance.';
      statusEl.classList.add('is-success');
      form.reset();
    });
  }
})();
