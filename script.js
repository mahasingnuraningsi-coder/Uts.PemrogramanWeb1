/* ============================================================
   script.js — Portfolio Mahasiswa | UTS Pemrograman Web 1
   
   Fitur:
   - Header Scroll Effect
   - Mobile Hamburger Menu
   - Active Navigation
   - Scroll Reveal Animations
   - Scroll to Top Button
   - Gallery Lightbox
   - Contact Form Validation
   - Toast Notifications
   - Dynamic Footer Year
   ============================================================ */

// ==============================
// 1. UTILITY FUNCTIONS
// ==============================

// Show Toast Notification (Aesthetic Version)
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  
  toast.textContent = message;
  toast.className = `toast toast-${type} show`;
  
  // Remove after 3.5 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// Get Current Year for Footer
function initFooterYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// ==============================
// 2. HEADER & NAVIGATION
// ==============================

function initHeader() {
  const header = document.querySelector('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('nav');

  if (!hamburger || !nav) return;

  // Toggle menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    nav.classList.toggle('open');
  });

  // Close menu on link click
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      nav.classList.remove('open');
    });
  });
}

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.remove('active'));
          const activeLink = document.querySelector(`nav a[href="#${entry.target.id}"]`);
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(section => observer.observe(section));
}

// ==============================
// 3. SCROLL ANIMATIONS
// ==============================

function initScrollReveal() {
  const sections = document.querySelectorAll('section:not(#home)');
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Add delay animation for cards inside
          const cards = entry.target.querySelectorAll('.skill-card, .gallery-item');
          cards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.1}s`;
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach(section => observer.observe(section));
}

function initScrollToTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==============================
// 4. GALLERY LIGHTBOX
// ==============================

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const imgEl = lightbox.querySelector('.lightbox-img');
  const holderEl = lightbox.querySelector('.lightbox-placeholder');
  const captionEl = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  // Open lightbox on gallery click
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const placeholder = item.querySelector('.gallery-placeholder');
      const caption = item.querySelector('.gallery-caption')?.textContent || '';

      if (img && imgEl && holderEl) {
        // Use actual image
        imgEl.src = img.src;
        imgEl.alt = img.alt;
        imgEl.style.display = 'block';
        holderEl.style.display = 'none';
      } else if (placeholder && imgEl && holderEl) {
        // Use placeholder color
        imgEl.style.display = 'none';
        holderEl.style.display = 'flex';
        
        // Copy color class
        holderEl.className = 'lightbox-placeholder';
        const colorClass = [...placeholder.classList].find(c => c.startsWith('gp-'));
        if (colorClass) holderEl.classList.add(colorClass);
        
        // Get text
        const textSpan = placeholder.querySelector('span:last-child');
        holderEl.textContent = textSpan ? textSpan.textContent : '';
      }

      if (captionEl) captionEl.textContent = caption;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close functions
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

// ==============================
// 5. CONTACT FORM
// ==============================

function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('.btn-submit');

  // Validate single field
  const validateField = (input) => {
    const group = input.closest('.form-group');
    if (!group) return true;

    const errorEl = group.querySelector('.error-msg');
    let isValid = true;

    // Check empty
    if (input.value.trim() === '') {
      group.classList.add('has-error');
      if (errorEl) errorEl.textContent = 'Kolom ini wajib diisi.';
      isValid = false;
    } 
    // Check email format
    else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      group.classList.add('has-error');
      if (errorEl) errorEl.textContent = 'Format email tidak valid.';
      isValid = false;
    } 
    else {
      group.classList.remove('has-error');
    }

    return isValid;
  };

  // Add blur and input listeners
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group && group.classList.contains('has-error')) {
        validateField(input);
      }
    });
  });

  // Submit handler
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      let allValid = true;
      let firstInvalid = null;

      form.querySelectorAll('input, textarea').forEach(input => {
        if (!validateField(input)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = input;
        }
      });

      if (allValid) {
        // Success
        showToast('✦ Pesan berhasil terkirim! Terima kasih.', 'success');
        form.querySelectorAll('input, textarea').forEach(el => el.value = '');
      } else {
        // Error - focus on first invalid field
        showToast('⚠ Mohon lengkapi semua kolom dengan benar.', 'error');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }
}

// ==============================
// 6. INITIALIZE ALL
// ==============================

document.addEventListener('DOMContentLoaded', () => {
  initFooterYear();
  initHeader();
  initMobileMenu();
  initActiveNav();
  initScrollReveal();
  initScrollToTop();
  initLightbox();
  initContactForm();
  
  console.log('%c✨ Portfolio Loaded Successfully!', 'color: #c8873a; font-size: 14px; font-weight: bold;');
});