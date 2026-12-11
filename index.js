const menuToggle = document.querySelector('.menu-toggle');
const heroNavigation = document.querySelector('.hero-navigation');

if (menuToggle && heroNavigation) {
  menuToggle.addEventListener('click', (event) => {
    if (window.matchMedia('(max-width: 900px)').matches) {
      event.preventDefault();
      const isOpen = heroNavigation.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    }
  });

  heroNavigation.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 900px)').matches) {
      heroNavigation.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
    }
  });
}

//a short pressed state for pointer activation.
document.querySelectorAll('a').forEach((link) => {
  link.addEventListener('pointerdown', () => link.classList.add('is-pressed'));
  link.addEventListener('pointerup', () => link.classList.remove('is-pressed'));
  link.addEventListener('pointerleave', () => link.classList.remove('is-pressed'));
});

// GSAP animations one hero timeline, floating shapes,
// and one reveal animation shared by the remaining sections.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (window.gsap && !prefersReducedMotion) {
  const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTimeline
    .from('.hero__logo-urho', {
      opacity: 0,
      y: -18,
      duration: 0.85,
      stagger: 0.12,
    })
    .from('.hero__offer-for-individual, .hero__we-create-great-better-solutions', {
      opacity: 0,
      y: 30,
      duration: 1,
    }, '-=0.2')
    .from('.hero__the-sense-of-advertising-changes-e, .hero__read-more', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.12,
    }, '-=0.35')
    .from('.hero__hero-person', {
      opacity: 0,
      x: 70,
      duration: 1.35,
    }, '-=0.8');

  // Decorative shapes float gently without changing their layout positions.
  gsap.to('.hero__shape-triangle-small', {
    y: -10,
    rotation: 8,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });
  gsap.to('.hero__shape-triangle-big', {
    y: 12,
    rotation: -6,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });
  gsap.to('.hero__shape-dots-diamond, .testimonials__shape-circle', {
    y: -16,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });
  gsap.to('.hero__shape-zigzag-double', {
    x: 14,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  const revealSections = document.querySelectorAll('.page-section:not(.section-hero)');
  const reveal = (section) => {
    const elements = section.querySelectorAll(
      'h2, h3, p, .blog-thumbnail-link, .person-image'
    );

    if (elements.length) {
      gsap.from(elements, {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }
  };

  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        reveal(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealSections.forEach((section) => sectionObserver.observe(section));
}
