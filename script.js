/* ============================================================
   La Perla del Pacífico — script.js
   Features:
   - Navbar scroll effect
   - Mobile hamburger menu
   - Menu tab filtering
   - Scroll-triggered fade-in animations
   - Reservation form validation
   - Active nav link highlighting
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR SCROLL EFFECT ─────────────────────────────── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }


  /* ── 2. HAMBURGER MOBILE MENU ───────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    // Close when a link is clicked
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }


  /* ── 3. ACTIVE NAV LINK ─────────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });


  /* ── 4. MENU TAB FILTER ─────────────────────────────────── */
  const tabs     = document.querySelectorAll('.menu-tab');
  const cards    = document.querySelectorAll('.menu-card[data-category]');
  if (tabs.length && cards.length) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Update active tab
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const category = tab.dataset.category;

        cards.forEach(card => {
          const show = category === 'all' || card.dataset.category === category;
          // Smooth show/hide
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          if (show) {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.96)';
            card.style.display = 'flex';
            requestAnimationFrame(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            });
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.96)';
            setTimeout(() => { card.style.display = 'none'; }, 280);
          }
        });
      });
    });
  }


  /* ── 5. SCROLL-TRIGGERED FADE-IN ─────────────────────────── */
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Staggered delay for sibling groups
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    fadeEls.forEach(el => observer.observe(el));
  }


  /* ── 6. RESERVATION FORM VALIDATION ─────────────────────── */
  const reservaForm = document.getElementById('reservaForm');
  const formSuccess = document.getElementById('formSuccess');
  if (reservaForm) {
    reservaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      // Clear old errors
      reservaForm.querySelectorAll('.field-error').forEach(el => el.remove());
      reservaForm.querySelectorAll('input, select, textarea').forEach(el => {
        el.style.borderColor = '';
      });

      // Validate required fields
      const required = reservaForm.querySelectorAll('[required]');
      required.forEach(field => {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#e05353';
          const err = document.createElement('span');
          err.className = 'field-error';
          err.textContent = 'Este campo es obligatorio';
          err.style.cssText = 'font-size:0.78rem;color:#e05353;margin-top:0.25rem;display:block;';
          field.parentNode.appendChild(err);
        }
      });

      // Email format check
      const emailField = reservaForm.querySelector('input[type="email"]');
      if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
        valid = false;
        emailField.style.borderColor = '#e05353';
        const err = document.createElement('span');
        err.className = 'field-error';
        err.textContent = 'Introduce un email válido';
        err.style.cssText = 'font-size:0.78rem;color:#e05353;margin-top:0.25rem;display:block;';
        emailField.parentNode.appendChild(err);
      }

      if (valid) {
        // Show success message (in real use, send data to backend)
        reservaForm.style.display = 'none';
        if (formSuccess) {
          formSuccess.style.display = 'block';
          formSuccess.innerHTML = `
            <div style="font-size:2.5rem;margin-bottom:0.8rem;">🎉</div>
            <strong>¡Reserva recibida!</strong><br>
            Te enviaremos una confirmación a tu email en los próximos minutos.<br>
            <small style="color:var(--muted);margin-top:0.5rem;display:block;">¿Alguna pregunta? Llámanos: <strong style="color:var(--text)">+34 000 000 000</strong></small>
          `;
        }
      }
    });
  }


  /* ── 7. PHONE ORDER BUTTON PULSE ─────────────────────────── */
  const phoneBtn = document.querySelector('.phone-pulse');
  if (phoneBtn) {
    setInterval(() => {
      phoneBtn.style.boxShadow = '0 0 0 8px rgba(139,195,74,0.25)';
      setTimeout(() => { phoneBtn.style.boxShadow = ''; }, 600);
    }, 2500);
  }


  /* ── 8. SMOOTH SCROLL FOR ANCHOR LINKS ──────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
