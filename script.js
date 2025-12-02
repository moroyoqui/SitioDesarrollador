const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-link');
const form = document.querySelector('.contact-form');
const formStatus = document.querySelector('.form-status');

const setTheme = (theme) => {
  body.classList.remove('light', 'dark');
  body.classList.add(theme);
  localStorage.setItem('theme', theme);
  if (themeIcon) {
    themeIcon.textContent = theme === 'light' ? '\u263D' : '\u2600';
  }
};

const initTheme = () => {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(saved || (prefersDark ? 'dark' : 'light'));
};

const toggleTheme = () => {
  const next = body.classList.contains('dark') ? 'light' : 'dark';
  setTheme(next);
};

const closeNav = () => {
  if (!navLinks) return;
  navLinks.classList.remove('open');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
};

initTheme();

if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen.toString());
  });
}

navLinkItems.forEach((link) => {
  link.addEventListener('click', () => closeNav());
});

// Add hover labels to skill icons using their alt text
document.querySelectorAll('.skill-icon').forEach((icon) => {
  if (!icon.title && icon.alt) {
    icon.title = icon.alt.replace(/ logo/i, '').replace(/ icon/i, '');
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute('id');
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (entry.isIntersecting) {
        navLinkItems.forEach((lnk) => lnk.classList.remove('active'));
        if (activeLink) {
          activeLink.classList.add('active');
          activeLink.setAttribute('aria-current', 'true');
        }
      } else if (activeLink) {
        activeLink.removeAttribute('aria-current');
      }
    });
  },
  { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
);

document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (formStatus) {
      formStatus.textContent = 'Thanks! This form is a placeholder - wire it up to your email or API.';
    }
    form.reset();
  });
}
