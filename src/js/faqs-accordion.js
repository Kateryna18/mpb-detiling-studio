// Accordion функціонал для FAQ
document.addEventListener('DOMContentLoaded', function() {
  const faqItems = document.querySelectorAll('.questions__item');

  faqItems.forEach(item => {
    const header = item.querySelector('.questions__item-header');
    const button = item.querySelector('.faqs__item-button');
    const answer = item.querySelector('.questions__item-answer');

    if (!header || !button || !answer) return;

    answer.style.maxHeight = '0';
    answer.style.opacity = '0';

    function toggleItem() {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';

      if (isExpanded) {
        button.setAttribute('aria-expanded', 'false');
        item.classList.remove('questions__item--active');
        answer.style.maxHeight = '0';
        answer.style.opacity = '0';
      } else {
        button.setAttribute('aria-expanded', 'true');
        item.classList.add('questions__item--active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.style.opacity = '1';
      }
    }

    header.addEventListener('click', function() {
      toggleItem();
    });

    window.addEventListener('resize', function() {
      if (button.getAttribute('aria-expanded') === 'true') {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
});
