// Сообщаем CSS, что JavaScript работает
document.documentElement.classList.add("js");

// ===== 1. Плавное появление блоков =====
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

// ===== 2. Снегопад =====
// Если человек отключил анимации в системе, снег не создаём совсем
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const snow = document.querySelector(".snow");

// Случайное число от min до max
const random = (min, max) => Math.random() * (max - min) + min;

if (snow && !reduceMotion) {
  const FLAKES = 30; // немного: слабым телефонам тоже должно быть легко

  for (let i = 0; i < FLAKES; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    if (Math.random() < 0.3) flake.classList.add("snowflake--near"); // 30% снежинок «ближе»

    // Внутренняя точка качается влево-вправо, внешний span падает
    const dot = document.createElement("span");
    dot.className = "snowflake__dot";
    dot.style.animationDuration = `${random(2, 4)}s`;
    flake.appendChild(dot);

    const size = random(3, 7); // размер в пикселях
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${random(0, 100)}%`;
    flake.style.opacity = random(0.6, 1).toFixed(2);
    flake.style.animationDuration = `${random(8, 16)}s`;   // скорость падения
    flake.style.animationDelay = `${random(-16, 0)}s`;     // отрицательная задержка: снег уже идёт при открытии
    flake.style.setProperty("--drift", `${random(-40, 40)}px`); // снос вбок

    snow.appendChild(flake);
  }

  // ===== 3. Золотые искры =====
  const SPARKLES = 12;
  for (let i = 0; i < SPARKLES; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = "✦";
    sparkle.style.left = `${random(4, 94)}%`;
    sparkle.style.top = `${random(3, 95)}%`;
    sparkle.style.fontSize = `${random(8, 16)}px`;
    sparkle.style.animationDuration = `${random(2.5, 5)}s`;
    sparkle.style.animationDelay = `${random(0, 5)}s`;
    snow.appendChild(sparkle);
  }
}
