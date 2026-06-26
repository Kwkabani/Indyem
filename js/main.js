// ===== Preloader =====
const preloader = document.getElementById('preloader');
if (preloader) {
  const hidePreloader = () => preloader.classList.add('hidden');
  window.addEventListener('load', hidePreloader);
  setTimeout(hidePreloader, 3000);
}

// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    menuToggle.classList.toggle('active');
    document.body.style.overflow = mainNav.classList.contains('open') ? 'hidden' : '';
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// ===== Header Scroll Effect =====
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
}, { passive: true });

// ===== Counter Animation =====
const counters = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      const target = parseInt(entry.target.dataset.target);
      const duration = 2000;
      const step = Math.ceil(target / (duration / 16));
      let current = 0;

      const updateCounter = () => {
        current += step;
        if (current >= target) {
          entry.target.textContent = '+' + target;
          return;
        }
        entry.target.textContent = '+' + current;
        requestAnimationFrame(updateCounter);
      };
      updateCounter();
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ===== Staggered Scroll Reveal =====
const staggerCards = document.querySelectorAll('.stagger-card');
const sections = document.querySelectorAll('.section');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      const cards = entry.target.querySelectorAll('.stagger-card');
      cards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.1}s`;
        card.classList.add('visible');
      });
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

sections.forEach(section => {
  section.classList.add('fade-in');
  revealObserver.observe(section);
});

// ===== FAQ Accordion =====
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item.active').forEach(active => {
      active.classList.remove('active');
      const answer = active.querySelector('.faq-answer');
      if (answer) answer.style.maxHeight = '0';
    });

    if (!isActive) {
      item.classList.add('active');
      const answer = item.querySelector('.faq-answer');
      if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// ===== Sticky WhatsApp Behavior =====
const waSticky = document.getElementById('waSticky');
if (waSticky) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      waSticky.style.display = 'block';
      waSticky.style.opacity = '1';
    } else {
      waSticky.style.opacity = '0';
      setTimeout(() => { waSticky.style.display = 'none'; }, 300);
    }
  }, { passive: true });
}

// ===== Hospitals Slider =====
const slider = document.getElementById('hospitalsSlider');
const prevBtn = document.querySelector('.slider-prev');
const nextBtn = document.querySelector('.slider-next');

if (slider && prevBtn && nextBtn) {
  const card = slider.querySelector('.hospital-card');
  const scrollAmount = (card?.offsetWidth || 310) + 24;

  prevBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  // Keyboard arrow keys
  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    if (e.key === 'ArrowLeft') slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });
  slider.setAttribute('tabindex', '0');
  slider.setAttribute('role', 'region');
  slider.setAttribute('aria-label', 'قائمة المستشفيات الشريكة');

  // Auto-scroll with pause on hover
  let autoScroll = setInterval(() => {
    if (!slider.matches(':hover') && !slider.closest('.hospitals-slider-wrapper')?.matches(':hover')) {
      slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }, 4000);

  // Reset auto-scroll on manual interaction
  const resetAutoScroll = () => {
    clearInterval(autoScroll);
    autoScroll = setInterval(() => {
      if (!slider.matches(':hover') && !slider.closest('.hospitals-slider-wrapper')?.matches(':hover')) {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 4000);
  };
  slider.addEventListener('scroll', resetAutoScroll);
  prevBtn.addEventListener('click', resetAutoScroll);
  nextBtn.addEventListener('click', resetAutoScroll);
}

// ===== Smooth Scroll for Nav Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});