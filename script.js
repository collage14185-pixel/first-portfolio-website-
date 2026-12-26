const navToggle = document.querySelector('.nav-toggle');
const topNav = document.querySelector('.top-nav');
const navLinks = document.querySelectorAll('.top-nav a');

if (navToggle && topNav) {
  navToggle.addEventListener('click', () => {
    topNav.classList.toggle('open');
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    topNav.classList.remove('open');
  });
});

const typedTextElement = document.querySelector('.typed-text');
const typingWords = ['coder', 'designer', 'learner'];
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;

function updateType() {
  const current = typingWords[typingIndex];
  const displayed = isDeleting ? current.slice(0, charIndex - 1) : current.slice(0, charIndex + 1);

  typedTextElement.textContent = displayed;

  if (!isDeleting && displayed === current) {
    setTimeout(() => (isDeleting = true), 1000);
  } else if (isDeleting && displayed === '') {
    isDeleting = false;
    typingIndex = (typingIndex + 1) % typingWords.length;
  }

  charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
  const delay = isDeleting ? 80 : 120;
  setTimeout(updateType, delay);
}

if (typedTextElement) {
  updateType();
}

const revealItems = document.querySelectorAll('.hero-section, .section, .site-footer');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));
