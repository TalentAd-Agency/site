// minimal navbar + reveal behaviour that fits our Tailwind setup

// mobile menu toggle
const menuToggle = document.querySelector('[data-menu-toggle]');
const menus = document.querySelectorAll('[data-menu]');
if (menuToggle && menus.length) {
  menuToggle.addEventListener('click', () => {
    menus.forEach(m => m.classList.toggle('hidden'));
  });
}

// fade/slide in on scroll for elements tagged .reveal
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  revealEls.forEach(el => {
    el.classList.add('opacity-0', 'translate-y-4', 'transition', 'duration-500');
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-4');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => io.observe(el));
}

console.log('Tailwind navbar + minimal scroll effects ready.');
