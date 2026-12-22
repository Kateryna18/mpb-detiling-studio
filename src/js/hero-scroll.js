// Плавна прокрутка до наступної секції при кліку на стрілку в hero
document.addEventListener('DOMContentLoaded', function () {
  const scrollDown = document.querySelector('.hero__scroll-down');
  if (!scrollDown) return;

  scrollDown.addEventListener('click', function (e) {
    const href = scrollDown.getAttribute('href');
    if (!href || href.charAt(0) !== '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});
