// ===== Яндекс Метрика: посещения и нажатия на кнопки =====
// Файл общий для всех страниц сайта. Чтобы считать кнопку, добавь ей в HTML
// атрибут data-goal="имя_цели" и создай в Метрике цель с таким же идентификатором.

// Номер счётчика из Метрики (только цифры, без кавычек).
// Пока здесь null, счётчик выключен: ничего не загружается и не отправляется.
const METRIKA_ID = null; // [заглушка: номер счётчика]

// Считаем только на настоящем сайте, чтобы проверки на ноутбуке не портили цифры
const isLiveSite = ["poryadochniy.uz", "www.poryadochniy.uz"].includes(location.hostname);

if (METRIKA_ID && isLiveSite) {
  // Пока скрипт Метрики грузится, складываем вызовы ym(...) в очередь ym.a.
  // Загрузившись, Метрика сама разберёт очередь, поэтому ранние нажатия не потеряются
  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now(); // время старта, его ждёт скрипт Метрики

  // async: страница не ждёт Метрику. Если она не загрузится, кнопки всё равно работают
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.appendChild(script);

  // init включает счётчик и сразу засчитывает посещение
  window.ym(METRIKA_ID, "init", {
    clickmap: true,            // карта кликов
    trackLinks: true,          // отчёт по переходам на внешние сайты
    accurateTrackBounce: true, // точный подсчёт отказов
  });

  // Один обработчик на всю страницу вместо отдельного на каждой кнопке.
  // preventDefault не вызываем: ссылка открывается как обычно,
  // это важно для встроенного браузера Instagram
  document.addEventListener("click", (event) => {
    // Нажать могли на иконку или текст внутри кнопки, closest найдёт саму кнопку
    const button = event.target.closest("[data-goal]");
    if (button) window.ym(METRIKA_ID, "reachGoal", button.dataset.goal);
  });
}
