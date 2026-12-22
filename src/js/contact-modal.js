// Модальне вікно для зв'язку з клієнтом
document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('contact-modal');
  const closeModal = document.getElementById('close-modal');
  const modalOverlay = document.getElementById('contact-modal-overlay');
  const modalContext = document.getElementById('modal-context');
  const defaultSubtitle = 'Зателефонуйте — підкажемо послугу і зорієнтуємо по ціні';

  function getActiveBodySize() {
    const select = document.getElementById('body-type-select');
    if (select && select.value) {
      return select.value.toUpperCase();
    }
    const activeItem = document.querySelector('.services__body-type-item--active');
    if (activeItem) {
      return (activeItem.getAttribute('data-body-type') || '').toUpperCase();
    }
    return '';
  }

  function setModalContext(serviceName) {
    const subtitle = modal ? modal.querySelector('.modal__subtitle') : null;
    if (!modalContext) return;

    if (serviceName) {
      const size = getActiveBodySize();
      modalContext.hidden = false;
      modalContext.textContent = size
        ? 'Вас цікавить: ' + serviceName + ', розмір ' + size
        : 'Вас цікавить: ' + serviceName;
      if (subtitle) subtitle.textContent = 'Зателефонуйте — підтвердимо деталі та зорієнтуємо по ціні';
    } else {
      modalContext.hidden = true;
      modalContext.textContent = '';
      if (subtitle) subtitle.textContent = defaultSubtitle;
    }
  }

  function openContactModal(serviceName) {
    if (modal && modalOverlay) {
      setModalContext(serviceName);
      modalOverlay.classList.add('modal--active');
      modal.classList.add('modal--active');
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
    }
  }

  function closeContactModal() {
    if (modal && modalOverlay) {
      modalOverlay.classList.remove('modal--active');
      modal.classList.remove('modal--active');
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
    }
  }

  document.addEventListener('click', function(e) {
    const button = e.target.closest('.js-contact-open');
    if (!button) return;
    e.preventDefault();
    openContactModal(button.getAttribute('data-service-name'));
  });

  if (closeModal) {
    closeModal.addEventListener('click', function() {
      closeContactModal();
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', function(e) {
      if (e.target === modalOverlay) {
        closeContactModal();
      }
    });
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('modal--active')) {
      closeContactModal();
    }
  });
});
