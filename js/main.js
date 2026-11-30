// Сообщаем CSS, что JavaScript работает
document.documentElement.classList.add("js");

// Находим все блоки, которые должны появляться при скролле
const items = document.querySelectorAll(".reveal");

// IntersectionObserver следит, когда элемент попадает в видимую область экрана
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible"); // запускаем CSS-анимацию
        observer.unobserve(entry.target);         // один раз достаточно
      }
    });
  },
  { threshold: 0.15 } // сработает, когда видно 15% элемента
);

items.forEach((el) => observer.observe(el));