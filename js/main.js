(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#site-nav');
  const year = document.querySelector('#year');
  const mobileViewport = window.matchMedia('(max-width: 700px)');

  if (year) year.textContent = String(new Date().getFullYear());

  if (menuButton && navigation) {
    const setMenuOpen = (open, returnFocus = false) => {
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      navigation.classList.toggle('is-open', open && mobileViewport.matches);
      document.body.classList.toggle('menu-open', open && mobileViewport.matches);
      if (returnFocus) menuButton.focus();
    };

    menuButton.addEventListener('click', () => {
      const opening = menuButton.getAttribute('aria-expanded') !== 'true';
      setMenuOpen(opening);
      if (opening && mobileViewport.matches) navigation.querySelector('a')?.focus();
    });

    navigation.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', event => {
      if (menuButton.getAttribute('aria-expanded') !== 'true' || !mobileViewport.matches) return;
      if (event.key === 'Escape') {
        setMenuOpen(false, true);
        return;
      }
      if (event.key === 'Tab') {
        const links = [...navigation.querySelectorAll('a')];
        const first = links[0];
        const last = links[links.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === menuButton)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener('click', event => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      if (open && !navigation.contains(event.target) && !menuButton.contains(event.target)) setMenuOpen(false);
    });

    mobileViewport.addEventListener('change', event => {
      if (!event.matches) setMenuOpen(false);
    });
  }

  const revealTargets = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
    revealTargets.forEach(target => observer.observe(target));
  } else {
    revealTargets.forEach(target => target.classList.add('is-visible'));
  }
})();
