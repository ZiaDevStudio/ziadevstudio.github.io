(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const setYear = () => document.querySelectorAll('[data-year]').forEach(node => { node.textContent = String(new Date().getFullYear()); });
  setYear();

  document.querySelectorAll('.demo-menu-toggle').forEach(button => {
    const nav = document.getElementById(button.getAttribute('aria-controls'));
    if (!nav) return;
    const mobile = window.matchMedia('(max-width: 1080px)');
    const close = (focus = false) => {
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
      if (focus) button.focus();
    };
    button.addEventListener('click', () => {
      const opening = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(opening));
      button.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', opening && mobile.matches);
      document.body.classList.toggle('nav-open', opening && mobile.matches);
      if (opening && mobile.matches) nav.querySelector('a')?.focus();
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => close()));
    document.addEventListener('keydown', event => {
      if (button.getAttribute('aria-expanded') !== 'true') return;
      if (event.key === 'Escape') {
        close(true);
        return;
      }
      if (event.key === 'Tab' && mobile.matches) {
        const links = [...nav.querySelectorAll('a')];
        const first = links[0];
        const last = links[links.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === button)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
    document.addEventListener('click', event => {
      if (button.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target) && !button.contains(event.target)) close();
    });
    mobile.addEventListener('change', event => { if (!event.matches) close(); });
  });

  document.querySelectorAll('[data-slider]').forEach(slider => {
    const slides = [...slider.querySelectorAll('.hero-slide')];
    const dots = [...slider.querySelectorAll('[data-slide-to]')];
    const previous = slider.querySelector('[data-slider-prev]');
    const next = slider.querySelector('[data-slider-next]');
    const count = slider.querySelector('[data-slide-current]');
    if (!slides.length) return;
    let current = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-active')));
    let timer = 0;
    const show = index => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        const image = slide.querySelector('img');
        if (image) image.loading = active ? 'eager' : 'lazy';
      });
      dots.forEach((dot, i) => {
        if (i === current) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      if (count) count.textContent = String(current + 1).padStart(2, '0');
    };
    const stop = () => { if (timer) window.clearInterval(timer); timer = 0; };
    const start = () => {
      stop();
      if (reducedMotion || document.hidden || slider.matches(':focus-within') || slider.matches(':hover')) return;
      const interval = Number(slider.dataset.interval) || 6500;
      timer = window.setInterval(() => show(current + 1), interval);
    };
    previous?.addEventListener('click', () => { show(current - 1); start(); });
    next?.addEventListener('click', () => { show(current + 1); start(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); start(); }));
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', event => { if (!slider.contains(event.relatedTarget)) start(); });
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    show(current);
    start();
  });

  document.querySelectorAll('img[data-fallback]').forEach(image => {
    const useFallback = () => {
      if (image.dataset.fallbackUsed) return;
      image.dataset.fallbackUsed = 'true';
      image.src = image.dataset.fallback;
      image.classList.add('image-fallback');
    };
    image.addEventListener('error', useFallback);
    if (image.complete && image.naturalWidth === 0) useFallback();
  });

  document.querySelectorAll('[data-menu-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.menuFilter;
      document.querySelectorAll('[data-menu-filter]').forEach(tab => {
        const active = tab === button;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('[data-menu-category]').forEach(item => {
        item.hidden = category !== 'all' && item.dataset.menuCategory !== category;
      });
    });
  });

  document.querySelectorAll('[data-demo-form]').forEach(form => {
    const status = form.querySelector('.form-status');
    form.addEventListener('input', event => {
      form.classList.remove('is-submitted');
      if (event.target.matches('input, select, textarea') && status) status.textContent = '';
      if (event.target.matches('input, select, textarea')) event.target.setAttribute('aria-invalid', event.target.validity.valid ? 'false' : 'true');
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const fields = [...form.querySelectorAll('input, select, textarea')];
      fields.forEach(field => field.setAttribute('aria-invalid', String(!field.checkValidity())));
      const invalid = fields.find(field => !field.checkValidity());
      if (invalid) {
        if (status) status.textContent = 'Please check the highlighted fields and try again.';
        invalid.focus();
        invalid.reportValidity();
        return;
      }
      if (status) status.textContent = 'Thanks — this demo form is complete. No information was sent or saved. Connect a real booking or inquiry service before launch.';
      form.classList.add('is-submitted');
    });
  });

  document.querySelectorAll('input[type="date"]').forEach(input => {
    const today = new Date();
    input.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  });

  const revealItems = document.querySelectorAll('main > section:not(.restaurant-hero):not(.school-hero):not(.build-hero)');
  revealItems.forEach(item => item.classList.add('demo-reveal'));
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.1, rootMargin: '0px 0px -22px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));
})();
