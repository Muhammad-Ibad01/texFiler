// Lightweight progressive enhancement for subtle section reveals.
const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible'));
}, { threshold: 0.12 });
revealItems.forEach((item) => observer.observe(item));
