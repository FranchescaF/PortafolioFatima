document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const langToggle = document.getElementById('langToggle');
  const themeToggle = document.getElementById('themeToggle');
  const statusLang = document.getElementById('statusLang');
  const tabs = document.querySelectorAll('.tab[data-section]');
  const sections = document.querySelectorAll('section[id]');

  // Language toggle
  langToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-lang');
    const next = current === 'es' ? 'en' : 'es';
    html.setAttribute('data-lang', next);
    html.lang = next;
    statusLang.textContent = next === 'es' ? 'Español' : 'English';
    try { localStorage.setItem('portfolio-lang', next); } catch {}
  });

  try {
    const saved = localStorage.getItem('portfolio-lang');
    if (saved === 'en' || saved === 'es') {
      html.setAttribute('data-lang', saved);
      html.lang = saved;
      statusLang.textContent = saved === 'es' ? 'Español' : 'English';
    }
  } catch {}

  // Theme toggle
  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  }

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  try {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    }
  } catch {}

  // Active tab tracking
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tabs.forEach(t => t.classList.remove('active'));
        const active = document.querySelector(`.tab[data-section="${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));

  // Smooth scroll on tab click
  tabs.forEach(tab => {
    tab.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(tab.dataset.section);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Certificate carousel
  const certTrack = document.getElementById('certTrack');
  const certPrev = document.getElementById('certPrev');
  const certNext = document.getElementById('certNext');

  if (certTrack && certPrev && certNext) {
    const scrollAmount = 296;
    certNext.addEventListener('click', () => {
      certTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
    certPrev.addEventListener('click', () => {
      certTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
  }
});
