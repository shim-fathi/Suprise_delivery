/* ============================================
   WEBBUILDER SURPRISE DELIVERY — APP.JS
   All animations, effects, interactions
   ============================================ */

'use strict';

// ============ LOADER ============
const loader = document.getElementById('loader');
const loaderProgress = document.querySelector('.loader-progress');
const loaderText = document.querySelector('.loader-text');

const loaderMessages = [
  'CRAFTING LUXURY EXPERIENCE...',
  'LOADING SURPRISES...',
  'PREPARING MAGIC...',
  'ALMOST READY...'
];

let progress = 0;
let msgIdx = 0;

const loaderInterval = loader ? setInterval(() => {
  progress += Math.random() * 15 + 5;
  if (progress > 100) progress = 100;
  if (loaderProgress) loaderProgress.style.width = progress + '%';
  if (progress % 25 < 10 && loaderText) {
    loaderText.textContent = loaderMessages[msgIdx % loaderMessages.length];
    msgIdx++;
  }
  if (progress >= 100) {
    clearInterval(loaderInterval);
    setTimeout(() => {
      loader.classList.add('hide');
      document.body.style.overflow = '';
      initAll();
    }, 400);
  }
}, 80) : null;

// Block scroll during loading (only on pages with loader)
if (loader) document.body.style.overflow = 'hidden';

// ============ NAVBAR ============
function initNavbar() {
  const nav = document.querySelector('nav');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');

  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Set active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ============ HERO SLIDESHOW ============
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  let current = 0;
  slides[0].classList.add('active');

  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
}

// ============ PARTICLES ============
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const PARTICLE_COUNT = 60;
  const particles = [];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = -Math.random() * 0.6 - 0.2;
      this.opacity = Math.random() * 0.6 + 0.1;
      this.life = 0;
      this.maxLife = Math.random() * 200 + 100;
      this.color = Math.random() > 0.6 ? '#FF1E1E' : '#ffffff';
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      if (this.life > this.maxLife || this.y < 0) this.reset();
    }
    draw() {
      const lifeRatio = this.life / this.maxLife;
      const alpha = this.opacity * Math.sin(lifeRatio * Math.PI);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = this.color === '#FF1E1E' ? 8 : 3;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

// ============ 3D CARD TILT ============
function initTiltCards() {
  const cards = document.querySelectorAll('.service-card, .why-card, .service-full-card, .glass-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -8;
      const rotY = ((x - cx) / cx) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(10px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
      card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s';
    });
  });
}

// ============ SCROLL REVEAL ============
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => observer.observe(el));
}

// ============ TESTIMONIAL SLIDER ============
function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0;
  let cardsVisible = window.innerWidth > 900 ? 2 : 1;

  function updateSlider() {
    cardsVisible = window.innerWidth > 900 ? 2 : 1;
    const cardWidth = cards[0] ? cards[0].offsetWidth + 32 : 0;
    track.style.transform = `translateX(-${current * cardWidth}px)`;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const max = cards.length - cardsVisible;
      if (current < max) current++;
      else current = 0;
      updateSlider();
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (current > 0) current--;
      else current = Math.max(0, cards.length - cardsVisible);
      updateSlider();
    });
  }

  window.addEventListener('resize', () => {
    cardsVisible = window.innerWidth > 900 ? 2 : 1;
    updateSlider();
  });

  // Auto-advance
  setInterval(() => {
    const max = cards.length - cardsVisible;
    if (current < max) current++;
    else current = 0;
    updateSlider();
  }, 5000);
}

// ============ GALLERY LIGHTBOX ============
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  const closeBtn = lightbox ? lightbox.querySelector('.lightbox-close') : null;
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (!lightbox || !lightboxImg) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ============ PARALLAX ============
function initParallax() {
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!parallaxEls.length) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    parallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + scrolled) * speed;
      el.style.transform = `translateY(${offset * 0.15}px)`;
    });
  });
}

// ============ HERO TEXT ANIMATION ============
function initHeroText() {
  const heroH1 = document.querySelector('.hero h1');
  if (!heroH1) return;
  heroH1.style.opacity = '0';
  heroH1.style.transform = 'translateY(30px)';
  setTimeout(() => {
    heroH1.style.transition = 'opacity 1s ease, transform 1s ease';
    heroH1.style.opacity = '1';
    heroH1.style.transform = 'translateY(0)';
  }, 200);

  const heroBadge = document.querySelector('.hero-badge');
  if (heroBadge) {
    heroBadge.style.opacity = '0';
    heroBadge.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      heroBadge.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      heroBadge.style.opacity = '1';
      heroBadge.style.transform = 'translateY(0)';
    }, 400);
  }

  const heroSub = document.querySelector('.hero-sub');
  if (heroSub) {
    heroSub.style.opacity = '0';
    heroSub.style.transform = 'translateY(20px)';
    setTimeout(() => {
      heroSub.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      heroSub.style.opacity = '1';
      heroSub.style.transform = 'translateY(0)';
    }, 600);
  }

  const heroBtns = document.querySelector('.hero-btns');
  if (heroBtns) {
    heroBtns.style.opacity = '0';
    heroBtns.style.transform = 'translateY(20px)';
    setTimeout(() => {
      heroBtns.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      heroBtns.style.opacity = '1';
      heroBtns.style.transform = 'translateY(0)';
    }, 800);
  }
}

// ============ CONFETTI ============
function initConfetti() {
  const confettiBtn = document.querySelector('.confetti-trigger');
  if (!confettiBtn) return;

  confettiBtn.addEventListener('click', () => {
    const colors = ['#FF1E1E', '#8B0000', '#FFFFFF', '#FF3D3D', '#FFD700'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.style.cssText = `
        position: fixed;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        width: ${Math.random() * 10 + 5}px;
        height: ${Math.random() * 10 + 5}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        z-index: 99999;
        pointer-events: none;
        animation: confettiDrop ${Math.random() * 2 + 1.5}s ease-out forwards;
        animation-delay: ${Math.random() * 0.5}s;
      `;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 3000);
    }
  });

  // Add confetti CSS
  if (!document.getElementById('confetti-style')) {
    const style = document.createElement('style');
    style.id = 'confetti-style';
    style.textContent = `
      @keyframes confettiDrop {
        0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

// ============ FLOATING ELEMENTS ============
function initFloatingElements() {
  const floatEls = document.querySelectorAll('.float-anim');
  floatEls.forEach((el, i) => {
    el.style.animation = `floatUp ${3 + i * 0.5}s ease-in-out infinite`;
    el.style.animationDelay = `${i * 0.4}s`;
  });

  if (!document.getElementById('float-style')) {
    const style = document.createElement('style');
    style.id = 'float-style';
    style.textContent = `
      @keyframes floatUp {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-12px); }
      }
    `;
    document.head.appendChild(style);
  }
}

// ============ NUMBER COUNTER ============
function animateCounter(el) {
  const target = parseInt(el.dataset.target || el.textContent);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const interval = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// ============ SMOOTH ANCHOR SCROLL ============
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============ RIPPLE EFFECT ============
function initRipple() {
  document.querySelectorAll('.btn-primary, .btn-whatsapp').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        top: ${e.clientY - rect.top - size / 2}px;
        left: ${e.clientX - rect.left - size / 2}px;
        transform: scale(0);
        animation: rippleAnim 0.6s ease-out forwards;
        pointer-events: none;
        z-index: 0;
      `;
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  if (!document.getElementById('ripple-style')) {
    const s = document.createElement('style');
    s.id = 'ripple-style';
    s.textContent = `@keyframes rippleAnim { to { transform: scale(3); opacity: 0; } }`;
    document.head.appendChild(s);
  }
}

// ============ SECTION BG GLOW ON SCROLL ============
function initSectionGlow() {
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    const scrollMid = window.scrollY + window.innerHeight / 2;
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollMid >= top && scrollMid <= bottom) {
        section.style.boxShadow = 'inset 0 0 150px rgba(255,30,30,0.02)';
      } else {
        section.style.boxShadow = '';
      }
    });
  });
}

// ============ INIT ALL ============
function initAll() {
  initNavbar();
  initHeroSlider();
  initParticles();
  initTiltCards();
  initScrollReveal();
  initTestimonialSlider();
  initLightbox();
  initParallax();
  initHeroText();
  initConfetti();
  initFloatingElements();
  initCounters();
  initSmoothScroll();
  initRipple();
  initSectionGlow();
}

// ============ DOM READY ============
document.addEventListener('DOMContentLoaded', () => {
  if (!loader) {
    // No loader on this page — init everything immediately
    initAll();
  }
  // If loader exists, initAll() is called by the loader interval above
});
