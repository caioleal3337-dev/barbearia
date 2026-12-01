const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  mainNav.classList.toggle('open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    mainNav.classList.remove('open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const dateInput = document.querySelector('#date');
const today = new Date();
dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];

document.querySelector('#booking-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const phone = String(formData.get('phone')).replace(/\D/g, '');
  if (phone.length < 10 || phone.length > 13) {
    document.querySelector('#phone').setCustomValidity('Informe um telefone com DDD.');
    document.querySelector('#phone').reportValidity();
    document.querySelector('#phone').addEventListener('input', (e) => e.target.setCustomValidity(''), { once: true });
    return;
  }

  const date = new Date(`${formData.get('date')}T12:00:00`).toLocaleDateString('pt-BR');
  const message = `Olá! Meu nome é ${formData.get('name')}. Gostaria de agendar ${formData.get('service')} para ${date}. Meu WhatsApp é ${formData.get('phone')}.`;
  const status = document.querySelector('#form-message');
  status.textContent = 'Abrindo o WhatsApp para você confirmar seu horário…';
  window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
