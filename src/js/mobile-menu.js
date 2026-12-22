// Мобільне меню (бургер-меню)
document.addEventListener('DOMContentLoaded', function() {
  const burgerMenu = document.getElementById('burger-menu');
  const navBox = document.getElementById('nav-box');
  const navLinks = document.querySelectorAll('.nav__link');
  const body = document.body;

  // Створюємо overlay для затемнення фону
  let menuOverlay = document.querySelector('.menu-overlay');
  if (!menuOverlay) {
    menuOverlay = document.createElement('div');
    menuOverlay.className = 'menu-overlay';
    document.body.appendChild(menuOverlay);
  }

  // Функція для відкриття/закриття меню
  function toggleMenu() {
    const isActive = navBox.classList.contains('active');
    
    if (isActive) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Функція для відкриття меню
  function openMenu() {
    navBox.classList.add('active');
    menuOverlay.classList.add('active');
    burgerMenu.classList.add('active');
    burgerMenu.setAttribute('aria-expanded', 'true');
    burgerMenu.setAttribute('aria-label', 'Закрити меню');
    body.classList.add('menu-open'); // Додаємо клас для приховування кнопки
    body.style.overflow = 'hidden'; // Блокуємо прокрутку сторінки
  }

  // Функція для закриття меню
  function closeMenu() {
    navBox.classList.remove('active');
    menuOverlay.classList.remove('active');
    burgerMenu.classList.remove('active');
    burgerMenu.setAttribute('aria-expanded', 'false');
    burgerMenu.setAttribute('aria-label', 'Відкрити меню');
    body.classList.remove('menu-open'); // Прибираємо клас для показу кнопки
    body.style.overflow = ''; // Відновлюємо прокрутку
  }

  // Обробник кліку на бургер-меню
  if (burgerMenu && navBox) {
    burgerMenu.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleMenu();
    });

    // Закриваємо меню при кліку на посилання
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        closeMenu();
      });
    });

    // Закриваємо меню при кліку на overlay
    menuOverlay.addEventListener('click', function() {
      closeMenu();
    });

    // Закриваємо меню при натисканні Escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navBox.classList.contains('active')) {
        closeMenu();
      }
    });

    // Закриваємо меню при зміні розміру вікна (якщо переходимо на планшетний розмір)
    let resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function() {
        if (window.innerWidth >= 768 && navBox.classList.contains('active')) {
          closeMenu();
        }
      }, 250);
    });
  }
});

