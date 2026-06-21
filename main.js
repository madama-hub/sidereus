/* ============================================================
   SIDEREUS — Main JavaScript
   Intersection Observer, scroll effects, mobile menu
   ============================================================ */

(function () {
  'use strict';

  // ----- Scroll-triggered reveal animations -----
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ----- Video play/pause on viewport visibility -----
  const sectionVideos = document.querySelectorAll('video[data-autoplay-section]');

  // iOS Safari unlock mechanism on first interaction
  let videosUnlocked = false;
  document.body.addEventListener('touchstart', () => {
    if (videosUnlocked) return;
    videosUnlocked = true;
    sectionVideos.forEach(video => {
      video.muted = true;
      video.play().then(() => {
        if (!video.classList.contains('is-playing')) {
          video.pause();
        }
      }).catch(() => {});
    });
  }, { once: true, passive: true });

  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.muted = true;
          video.playsInline = true;
          video.classList.add('is-playing');
          
          // Use setTimeout to avoid interfering with immediate page load parsing
          setTimeout(() => {
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch((e) => {
                console.log("Safari blocked autoplay, waiting for interaction");
              });
            }
          }, 100);
        } else {
          video.classList.remove('is-playing');
          video.pause();
        }
      });
    },
    { threshold: 0.1 }
  );

  sectionVideos.forEach((video) => {
    // Explicitly set muted via DOM before observer attaches
    video.muted = true;
    video.defaultMuted = true;
    videoObserver.observe(video);
  });

  // ----- Header scroll effect -----
  // Adds solid background with backdrop blur when scrolled past the hero
  const header = document.getElementById('site-header');
  let ticking = false;

  function updateHeader() {
    if (window.scrollY > 80) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });


  // ----- Mobile menu toggle -----
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = mobileMenu.querySelectorAll('a');

  function openMenu() {
    menuToggle.classList.add('is-active');
    mobileMenu.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menuToggle.classList.remove('is-active');
    mobileMenu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', () => {
    if (mobileMenu.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close mobile menu on link click
  mobileMenuLinks.forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  // Close mobile menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu();
      menuToggle.focus();
    }
  });


  // ----- Smooth scroll for anchor links -----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });


  // ----- Initial state -----
  updateHeader();

})();
