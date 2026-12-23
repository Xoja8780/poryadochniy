// ===== Кнопки «Заказать» =====
// Добавляем к ссылке на Telegram готовое сообщение с названием товара.
// Человеку остаётся нажать «Отправить», а менеджер сразу видит, что заказывают.
// Если JS не загрузится, кнопка всё равно откроет чат, просто без текста.
document.querySelectorAll("[data-order]").forEach((link) => {
  // closest ищет ближайшего родителя: так берём название именно из своей карточки
  const title = link.closest(".card").querySelector(".card__title").textContent.trim();
  const message = `Здравствуйте! Хочу заказать: ${title}`;

  // encodeURIComponent превращает пробелы и кириллицу в безопасный для ссылки вид
  link.href += `?text=${encodeURIComponent(message)}`;
});
