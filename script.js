// AERO_TERRA — Interações da página
(function () {
  'use strict';

  // Scroll suave para âncoras internas
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Formulário de acesso alpha
  const form = document.getElementById('access-form');
  const input = document.getElementById('pilot-email');
  const msg = document.getElementById('form-msg');

  if (form && input && msg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = input.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        msg.textContent = '// ERRO: PILOT_ID inválido';
        msg.style.color = '#ff5577';
        return;
      }
      msg.textContent = '// ACESSO SOLICITADO. AGUARDE SINCRONIZAÇÃO NEURAL.';
      msg.style.color = '#00ff41';
      input.value = '';
    });
  }

  // Animação de entrada ao rolar
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.feature, .stat, .section-title').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Status do sistema (efeito de "pulse" no badge)
  const badge = document.querySelector('.badge');
  if (badge) {
    setInterval(() => {
      badge.style.opacity = badge.style.opacity === '0.5' ? '1' : '0.5';
    }, 1500);
  }

  console.log('%c AERO_TERRA SYSTEMS // 2088 ', 'background:#00ff41;color:#08120e;font-weight:bold;padding:4px 8px;');
})();
