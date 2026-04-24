document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const modalOverlay = document.getElementById('modalOverlay');
  const closeModal = document.getElementById('closeModal');
  const modalOk = document.getElementById('modalOk');
  const modalTriggers = document.querySelectorAll('.js-modal-trigger');

  // 1. Modal Control
  const openModal = () => modalOverlay.style.display = 'flex';
  const hideModal = () => modalOverlay.style.display = 'none';

  modalTriggers.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  }));

  [closeModal, modalOk].forEach(btn => btn.addEventListener('click', hideModal));

  window.addEventListener('click', (e) => {
    if (e.target === modalOverlay) hideModal();
  });

  // 2. Smooth Scrolling
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // 3. Scroll Reveal Animation
  const observerOptions = { threshold: 0.1 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.card, .stat-card, .road-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
  });

  console.log("CampusCart: UI Fix Applied. All systems operational.");
});