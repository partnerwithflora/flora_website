const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const siteNav = document.querySelector('.site-nav');
const navToggle = document.querySelector('.nav-toggle');
const pageNav = document.querySelector('.page-nav');

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

pageNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.focus();
  }
});

const animatedElements = document.querySelectorAll(
  '.motion-in, .page-about .about-image-wrap img, .page-about .about-copy, .experience-copy, .skills-copy, .tool-logos img, .social-phone, .poster-row img, .video-gallery figure, .contact-info'
);

if (reduceMotion) {
  animatedElements.forEach((element) => element.classList.add('is-visible'));
} else if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animatedElements.forEach((element, index) => {
    if (element.matches('.poster-row img')) element.style.setProperty('--i', index % 7);
    revealObserver.observe(element);
  });
} else {
  animatedElements.forEach((element) => element.classList.add('is-visible'));
}

// Muted clips autoplay when the video page enters view and pause off screen.
const videos = document.querySelectorAll('.video-phone video');
videos.forEach((video) => {
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
});

if ('IntersectionObserver' in window) {
  const playbackObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.play().catch(() => {});
      } else {
        entry.target.pause();
      }
    });
  }, { threshold: 0.25 });
  videos.forEach((video) => playbackObserver.observe(video));
} else {
  videos.forEach((video) => video.play().catch(() => {}));
}
