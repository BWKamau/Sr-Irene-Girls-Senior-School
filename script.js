// ==========================
// MAIN SCRIPT FOR WEBSITE
// ==========================

// Hide preloader after full page load (images/videos)
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('hidden');
    setTimeout(() => (preloader.style.display = 'none'), 600);
  }
});

// Helper function
const safe = (sel) => document.querySelector(sel);

document.addEventListener('DOMContentLoaded', () => {
  // Inject style for hidden slides (for filtering)
  if (!document.getElementById('slide-hidden-style')) {
    const style = document.createElement('style');
    style.id = 'slide-hidden-style';
    style.textContent = `.slide-hidden { display: none !important; }`;
    document.head.appendChild(style);
  }

  // Initialize AOS
  if (window.AOS) {
    try {
      AOS.init({ duration: 700, once: true, offset: 80 });
    } catch (e) {
      console.warn('AOS init failed', e);
    }
  }

  // Footer year
  const yearEl = safe('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth scroll navigation
  const navLinks = document.querySelectorAll('a.navlink');
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      navLinks.forEach((n) => n.classList.remove('active'));
      link.classList.add('active');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // CTA buttons (scroll to contact)
  document.querySelectorAll('a.cta, .btn-primary, button.cta, button.btn-primary').forEach((el) => {
    el.addEventListener('click', (e) => {
      const href = el.getAttribute && el.getAttribute('href');
      if (href === '#contact') {
        e.preventDefault();
        const contact = safe('#contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Gallery lightbox
  const lightbox = safe('#lightbox');
  const lightboxImg = safe('#lightboxImg');
  document.querySelectorAll('.gallery img').forEach((img) => {
    img.addEventListener('click', () => {
      const src = img.dataset.full || img.src;
      if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightbox.style.display = 'flex';
      }
    });
  });
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('close')) {
        lightbox.style.display = 'none';
      }
    });
  }

  // Back to top button
  const toTop = safe('#toTop');
  if (toTop) {
    toTop.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: 'smooth' })
    );
    const toggleToTop = () =>
      (toTop.style.display = window.scrollY > 400 ? 'flex' : 'none');
    toggleToTop();
    let t;
    window.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(toggleToTop, 120);
    });
  }

  // Contact form (demo)
  const contactForm = safe('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      setTimeout(() => {
        alert('Thank you — your message has been sent (demo).');
        contactForm.reset();
        if (submitBtn) submitBtn.disabled = false;
      }, 800);
    });
  }

  // Initialize Swiper if available
  if (typeof Swiper !== 'undefined') {
    const gallerySwiper = new Swiper('.gallery-swiper', {
      slidesPerView: 3,
      spaceBetween: 20,
      loop: true,
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        320: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });

    // Gallery filters
    const filters = document.querySelectorAll('.filter');
    filters.forEach((button) => {
      button.addEventListener('click', () => {
        filters.forEach((b) => b.classList.remove('active'));
        button.classList.add('active');
        const category = button.dataset.filter;
        document.querySelectorAll('.swiper-slide').forEach((slide) => {
          if (category === 'all' || slide.dataset.category === category)
            slide.classList.remove('slide-hidden');
          else slide.classList.add('slide-hidden');
        });
        gallerySwiper.update();
      });
    });
  }

  // Header scroll behavior (fluid hero transition)
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Typed headline
  (function () {
    const phrases = [
      'Shaping bright minds',
      'Discipline • Service • Excellence',
      'A tradition of compassionate leadership',
    ];
    let i = 0,
      j = 0,
      cur = '',
      isDeleting = false,
      wait = 1500;
    const el = document.getElementById('typed');
    if (!el) return;
    function tick() {
      const full = phrases[i];
      if (isDeleting) cur = full.substring(0, cur.length - 1);
      else cur = full.substring(0, cur.length + 1);
      el.textContent = cur;
      let delta = 120 - Math.random() * 50;
      if (isDeleting) delta /= 2;
      if (!isDeleting && cur === full) {
        delta = wait;
        isDeleting = true;
      } else if (isDeleting && cur === '') {
        isDeleting = false;
        i = (i + 1) % phrases.length;
        delta = 300;
      }
      setTimeout(tick, delta);
    }
    tick();
  })();

  // Stats counter
  (function () {
    const facts = document.querySelectorAll('.fact-num');
    if (!facts.length) return;
    const run = (el) => {
      const target = +el.getAttribute('data-target') || 0;
      const dur = 1200;
      let start = 0,
        step = Math.ceil(target / (dur / 30));
      const t = setInterval(() => {
        start += step;
        if (start >= target) {
          el.textContent = target;
          clearInterval(t);
        } else el.textContent = start;
      }, 30);
    };
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll('.fact-num')
              .forEach((fn) => run(fn));
            obs.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    const q = document.querySelector('.quick-facts');
    if (q) obs.observe(q);
  })();

// Mobile menu toggle 
const nav = document.querySelector('nav ul');
const toggle = document.createElement('div');
toggle.className = 'menu-toggle';
toggle.innerHTML = '<i class="fas fa-bars"></i>';
document.querySelector('header .nav').appendChild(toggle);

toggle.addEventListener('click', () => {
  nav.classList.toggle('active');
  toggle.innerHTML = nav.classList.contains('active')
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});


  // Scroll-down chevron
  document.querySelectorAll('.scroll-down').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.target || '#about');
      if (target)
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Lazy loading for all images
  document.querySelectorAll('img').forEach((img) => {
    if (!img.hasAttribute('loading'))
      img.setAttribute('loading', 'lazy');
  });
});
// End of script.js