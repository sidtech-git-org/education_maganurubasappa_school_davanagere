/* filepath: d:\SidTech\education_maganurubasappa_school_davanagere\assets\js\shared.js */

// Footer year
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', 
        menuBtn.getAttribute('aria-expanded') === 'false' ? 'true' : 'false'
      );
    });

    // Close menu on link click
    const menuLinks = mobileMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // FAQ accordion
  const faqButtons = document.querySelectorAll('.faq-btn');
  faqButtons.forEach(button => {
    button.addEventListener('click', function() {
      const panel = this.nextElementSibling;
      const icon = this.querySelector('.faq-icon');
      const isOpen = !panel.classList.contains('hidden');

      // Close all other panels
      document.querySelectorAll('.faq-panel').forEach(p => {
        p.classList.add('hidden');
      });
      document.querySelectorAll('.faq-icon').forEach(i => {
        i.textContent = '+';
      });

      // Toggle current panel
      if (isOpen) {
        panel.classList.add('hidden');
        icon.textContent = '+';
      } else {
        panel.classList.remove('hidden');
        icon.textContent = '−';
      }
    });
  });

  // ===== Lightbox Gallery (for facilities.html) =====
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  if (galleryItems.length > 0) {
    galleryItems.forEach(item => {
      item.addEventListener('click', function() {
        const src = this.getAttribute('data-src');
        lightboxImg.src = src;
        lightbox.classList.remove('hidden');
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.classList.add('hidden');
      });
    }

    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
          lightbox.classList.add('hidden');
        }
      });
    }
  }

  // ===== Update Footer Year =====
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // ===== Smooth Scroll for Anchor Links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== Form Validation (contact.html) =====
  const contactForm = document.querySelector('form[action*="formspree"]');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      const phone = this.querySelector('input[name="phone"]');
      const phoneRegex = /^[0-9+\s\-()]{10,}$/;
      
      if (!phoneRegex.test(phone.value)) {
        e.preventDefault();
        alert('Please enter a valid phone number');
        phone.focus();
      }
    });
  }
});