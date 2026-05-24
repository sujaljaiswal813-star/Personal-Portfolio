const typedStrings = [
  'Frontend Developer',
  'Creative Web Developer'
];

const typedText = document.getElementById('typedText');
const pageLoader = document.getElementById('pageLoader');
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
const navLinks = document.querySelectorAll('.site-nav a');
const year = document.getElementById('year');
const cursorGlow = document.getElementById('cursorGlow');
const toTop = document.getElementById('toTop');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

let typedIndex = 0;
let charIndex = 0;
let deleting = false;

function updateTypewriter() {
  if (!typedText) return;

  const current = typedStrings[typedIndex];

  if (!deleting) {
    typedText.textContent = current.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex === current.length) {
      deleting = true;
      setTimeout(updateTypewriter, 1600);
      return;
    }
  } else {
    typedText.textContent = current.slice(0, charIndex - 1);
    charIndex -= 1;

    if (charIndex === 0) {
      deleting = false;
      typedIndex = (typedIndex + 1) % typedStrings.length;
    }
  }

  setTimeout(updateTypewriter, deleting ? 45 : 90);
}

function initializeReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.14 }
  );

  reveals.forEach((item) => observer.observe(item));
}

function setActiveNav() {
  const sections = document.querySelectorAll('main section[id]');
  const top = window.scrollY + 120;

  sections.forEach((section) => {
    const offset = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}

function toggleNav(force) {
  const isOpen = typeof force === 'boolean' ? force : !siteNav.classList.contains('open');
  siteNav.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

function createParticles() {
  const layer = document.getElementById('particleLayer');
  if (!layer) return;

  for (let i = 0; i < 28; i += 1) {
    const dot = document.createElement('span');
    dot.style.position = 'absolute';
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.width = `${Math.random() * 3 + 2}px`;
    dot.style.height = dot.style.width;
    dot.style.borderRadius = '999px';
    dot.style.background = 'rgba(255,255,255,0.8)';
    dot.style.opacity = String(0.12 + Math.random() * 0.4);
    dot.style.animation = `drift ${Math.random() * 18 + 12}s linear infinite`;
    layer.appendChild(dot);
  }
}

function applyRippleEffect(event) {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple-active';
  const size = Math.max(rect.width, rect.height);
  ripple.style.position = 'absolute';
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.borderRadius = '999px';
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
  ripple.style.background = 'rgba(255,255,255,0.12)';
  ripple.style.pointerEvents = 'none';
  ripple.style.transform = 'scale(0)';
  ripple.style.transition = 'transform 320ms ease, opacity 320ms ease';
  button.appendChild(ripple);

  requestAnimationFrame(() => {
    ripple.style.transform = 'scale(1.5)';
    ripple.style.opacity = '0';
  });

  setTimeout(() => ripple.remove(), 360);
}

function handleMouseMove(event) {
  cursorGlow.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
}

function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please complete all fields before sending.';
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formStatus.textContent = 'Please enter a valid email address.';
    return;
  }

  if (message.length < 20) {
    formStatus.textContent = 'Message should be at least 20 characters long.';
    return;
  }

  formStatus.textContent = `Thanks ${name}! Your message is ready to send.`;
  contactForm.reset();
}

function init() {
  if (year) year.textContent = new Date().getFullYear();
  if (typedText) updateTypewriter();
  initializeReveal();
  createParticles();
  setActiveNav();

  if (pageLoader) {
    window.setTimeout(() => pageLoader.classList.add('hidden'), 800);
  }

  document.addEventListener('mousemove', handleMouseMove); 
  document.body.classList.add('has-cursor');

  navToggle?.addEventListener('click', () => toggleNav());
  navLinks.forEach((link) => {
    link.addEventListener('click', () => toggleNav(false));
  });

  window.addEventListener('scroll', setActiveNav);

  document.querySelectorAll('.ripple').forEach((button) => {
    button.addEventListener('click', applyRippleEffect);
  });

  toTop?.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  contactForm?.addEventListener('submit', handleContactSubmit);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
