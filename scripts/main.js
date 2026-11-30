document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const langToggle = document.getElementById('langToggle');
  const themeToggle = document.getElementById('themeToggle');
  const statusLang = document.getElementById('statusLang');
  const tabs = document.querySelectorAll('.tab[data-section]');
  const sections = document.querySelectorAll('section[id]');

  // Language toggle
  function getLang() { return html.getAttribute('data-lang') || 'es'; }

  langToggle.addEventListener('click', () => {
    const next = getLang() === 'es' ? 'en' : 'es';
    html.setAttribute('data-lang', next);
    html.lang = next;
    statusLang.textContent = next === 'es' ? 'Español' : 'English';
    try { localStorage.setItem('portfolio-lang', next); } catch {}
    runTyping();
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
  const tabObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tabs.forEach(t => t.classList.remove('active'));
        const active = document.querySelector(`.tab[data-section="${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => tabObserver.observe(s));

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

    // Drag-to-scroll with mouse
    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;

    certTrack.addEventListener('mousedown', e => {
      isDragging = true;
      certTrack.classList.add('dragging');
      startX = e.pageX - certTrack.offsetLeft;
      scrollLeft = certTrack.scrollLeft;
    });

    certTrack.addEventListener('mousemove', e => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - certTrack.offsetLeft;
      certTrack.scrollLeft = scrollLeft - (x - startX);
    });

    const stopDrag = () => {
      isDragging = false;
      certTrack.classList.remove('dragging');
    };
    certTrack.addEventListener('mouseup', stopDrag);
    certTrack.addEventListener('mouseleave', stopDrag);
  }

  // Typing effect — sequential: prompt → name → title
  const typingEl = document.getElementById('typingText');
  const heroName = document.getElementById('heroName');
  const heroTitle = document.getElementById('heroTitle');
  let typingTimeout;

  function typeText(el, text, speed, callback) {
    el.textContent = '';
    el.classList.add('typing-active');
    let i = 0;
    function step() {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
        typingTimeout = setTimeout(step, speed);
      } else {
        el.classList.remove('typing-active');
        el.classList.add('typed');
        if (callback) setTimeout(callback, 150);
      }
    }
    step();
  }

  function runTyping() {
    if (!typingEl) return;
    clearTimeout(typingTimeout);
    [typingEl, heroName, heroTitle].forEach(el => {
      el.classList.remove('done', 'typed', 'typing-active');
      el.textContent = '';
    });
    const promptText = getLang() === 'es' ? 'Hola, soy' : "Hi, I'm";
    typeText(typingEl, promptText, 70, () => {
      typeText(heroName, 'Franchesca Zelaya', 45, () => {
        typeText(heroTitle, 'Full Stack Developer', 35, () => {
          setTimeout(() => typingEl.classList.add('done'), 500);
        });
      });
    });
  }

  runTyping();

  // Scroll reveal
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
    revealObserver.observe(el);
  });

  // Lightbox for certificates
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.cert-card[data-cert]').forEach(card => {
    card.addEventListener('click', () => {
      const src = card.dataset.cert;
      const type = card.dataset.type;
      lightboxContent.innerHTML = '';
      if (type === 'image') {
        const img = document.createElement('img');
        img.src = src;
        img.alt = card.querySelector('.cert-label').textContent;
        img.oncontextmenu = e => e.preventDefault();
        lightboxContent.appendChild(img);
      } else {
        const iframe = document.createElement('iframe');
        iframe.src = src + '#toolbar=0&navpanes=0&scrollbar=1';
        iframe.title = card.querySelector('.cert-label').textContent;
        lightboxContent.appendChild(iframe);
      }
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightboxContent.innerHTML = '';
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });
});
