document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     MOBILE NAV TOGGLE
     ============================================================ */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when a link is clicked (mobile)
    primaryNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ============================================================
     PROJECT PREVIEW MODAL
     ============================================================ */
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');

  function openPreview(id) {
    const container = document.querySelector(`#${id}`);
    if (!container || !modal || !modalBody) return;
    modalBody.innerHTML = container.innerHTML;
    if (modalTitle) modalTitle.textContent = 'Project Preview';
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closePreview() {
    if (!modal || !modalBody) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    modalBody.innerHTML = '';
    document.body.style.overflow = '';
  }

  // Open via explicit preview buttons
  document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openPreview(btn.dataset.preview);
    });
  });

  // Open via clicking the media/image area itself
  document.querySelectorAll('.case-media[data-preview]').forEach(media => {
    media.addEventListener('click', () => {
      openPreview(media.dataset.preview);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closePreview);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePreview();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('show')) closePreview();
  });

  /* ============================================================
     CONTACT FORM (inline feedback, no alert())
     ============================================================ */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const sendButton = form.querySelector('button[type="submit"]');
      const originalLabel = sendButton.textContent;
      sendButton.textContent = 'Sending...';
      sendButton.disabled = true;
      if (formNote) { formNote.textContent = ''; formNote.style.color = 'var(--ink-soft)'; }

      const formData = new FormData(form);
      const formAction = form.action;

      try {
        const response = await fetch(formAction, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          if (formNote) {
            formNote.textContent = "Thanks! Your message has been sent — I'll get back to you soon.";
            formNote.style.color = '#3f8a5a';
          }
          form.reset();
        } else {
          const data = await response.json().catch(() => null);
          const errMsg = data && data.errors
            ? data.errors.map(err => err.message).join(', ')
            : 'Something went wrong. Please try again.';
          if (formNote) { formNote.textContent = errMsg; formNote.style.color = '#b04a4a'; }
        }
      } catch (err) {
        console.error('Submission error:', err);
        if (formNote) {
          formNote.textContent = 'Connection error. Please try again later or email me directly.';
          formNote.style.color = '#b04a4a';
        }
      } finally {
        sendButton.textContent = originalLabel;
        sendButton.disabled = false;
      }
    });
  }

  /* ============================================================
     FOOTER YEAR
     ============================================================ */
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  /* ============================================================
     SCROLL REVEAL
     ============================================================ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ============================================================
     BACK TO TOP
     ============================================================ */
  const backTop = document.getElementById('backTop');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('show', window.scrollY > 480);
    }, { passive: true });

    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     SMOOTH-SCROLL FOR IN-PAGE ANCHORS WHEN ARRIVING WITH #hash
     ============================================================ */
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  }

});
