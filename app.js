/* ===== Литера — интернет-магазин книг =====
   Данные о книгах и логика сайта (каталог, поиск, фильтры, корзина) */

const BOOKS = [
  { id: 1,  title: "Мастер и Маргарита",      author: "Михаил Булгаков",   genre: "Классика",   price: 14, hue: 210, featured: true },
  { id: 2,  title: "Преступление и наказание", author: "Фёдор Достоевский", genre: "Классика",   price: 12, hue: 25,  featured: true },
  { id: 3,  title: "Война и мир",             author: "Лев Толстой",       genre: "Классика",   price: 18, hue: 160 },
  { id: 4,  title: "Анна Каренина",           author: "Лев Толстой",       genre: "Классика",   price: 13, hue: 340 },
  { id: 5,  title: "Дюна",                    author: "Фрэнк Герберт",     genre: "Фантастика", price: 16, hue: 35,  featured: true },
  { id: 6,  title: "Солярис",                 author: "Станислав Лем",     genre: "Фантастика", price: 11, hue: 200 },
  { id: 7,  title: "Основание",               author: "Айзек Азимов",      genre: "Фантастика", price: 15, hue: 260 },
  { id: 8,  title: "Пикник на обочине",       author: "Аркадий и Борис Стругацкие", genre: "Фантастика", price: 10, hue: 120, isNew: true },
  { id: 9,  title: "Десять негритят",         author: "Агата Кристи",      genre: "Детектив",   price: 9,  hue: 0,   featured: true },
  { id: 10, title: "Шерлок Холмс. Рассказы",  author: "Артур Конан Дойл",  genre: "Детектив",   price: 12, hue: 220 },
  { id: 11, title: "Девушка с татуировкой дракона", author: "Стиг Ларссон", genre: "Детектив",  price: 14, hue: 280, isNew: true },
  { id: 12, title: "Гордость и предубеждение", author: "Джейн Остин",      genre: "Роман",      price: 11, hue: 320 },
  { id: 13, title: "Три товарища",              author: "Эрих Мария Ремарк", genre: "Роман",      price: 13, hue: 190, featured: true },
  { id: 14, title: "Великий Гэтсби",          author: "Фрэнсис С. Фицджеральд", genre: "Роман",  price: 10, hue: 45 },
  { id: 15, title: "Сияние",                  author: "Стивен Кинг",       genre: "Ужасы",      price: 15, hue: 5,   isNew: true },
  { id: 16, title: "Дракула",                 author: "Брэм Стокер",       genre: "Ужасы",      price: 12, hue: 350 },
  { id: 17, title: "Франкенштейн",            author: "Мэри Шелли",        genre: "Ужасы",      price: 11, hue: 145 },
  { id: 18, title: "Sapiens. Краткая история человечества", author: "Юваль Ной Харари", genre: "Нон-фикшн", price: 19, hue: 30, isNew: true },
  { id: 19, title: "Думай медленно… решай быстро", author: "Даниэль Канеман", genre: "Нон-фикшн", price: 17, hue: 215 },
  { id: 20, title: "Краткая история времени", author: "Стивен Хокинг",     genre: "Нон-фикшн",  price: 14, hue: 250 },
];

/* ---------- Вспомогательные функции ---------- */

// Создание карточки книги (обложка генерируется средствами CSS)
function bookCard(book) {
  return `
  <article class="book-card" data-genre="${book.genre}">
    <div class="cover" style="--h:${book.hue}">
      <span class="cover-author">${book.author}</span>
      <span class="cover-title">${book.title}</span>
    </div>
    <div class="card-body">
      <h3>${book.title}</h3>
      <p class="author">${book.author}</p>
      <div class="card-row">
        <span class="price">${book.price} ₼</span>
        <button class="btn-add" onclick="addToCart(${book.id})">В корзину</button>
      </div>
    </div>
  </article>`;
}

function renderBooks(list, containerId) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.innerHTML = list.length
    ? list.map(bookCard).join("")
    : `<p class="empty">Ничего не найдено…</p>`;
  const counter = document.getElementById("result-count");
  if (counter) counter.textContent = `Найдено книг: ${list.length}`;
}

/* ---------- Каталог: поиск, фильтр, сортировка ---------- */

const state = { query: "", genre: "Все", sort: "default" };

function applyFilters() {
  let list = [...BOOKS];
  if (state.genre !== "Все") list = list.filter(b => b.genre === state.genre);
  if (state.query) {
    const q = state.query.toLowerCase();
    list = list.filter(b =>
      b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));
  }
  if (state.sort === "price-asc")  list.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (state.sort === "title")     list.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  renderBooks(list, "catalog-grid");
}

function initCatalog() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  // Кнопки жанров строятся из данных автоматически
  const genres = ["Все", ...new Set(BOOKS.map(b => b.genre))];
  const bar = document.getElementById("genre-bar");
  bar.innerHTML = genres.map(g =>
    `<button class="chip${g === "Все" ? " active" : ""}" data-genre="${g}">${g}</button>`).join("");
  bar.addEventListener("click", e => {
    if (!e.target.matches(".chip")) return;
    bar.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    e.target.classList.add("active");
    state.genre = e.target.dataset.genre;
    applyFilters();
  });

  document.getElementById("search-input").addEventListener("input", e => {
    state.query = e.target.value.trim();
    applyFilters();
  });

  document.getElementById("sort-select").addEventListener("change", e => {
    state.sort = e.target.value;
    applyFilters();
  });

  applyFilters();
}

/* ---------- Корзина (сохраняется в localStorage) ---------- */

function getCart() {
  try { return JSON.parse(localStorage.getItem("litera-cart")) || {}; }
  catch { return {}; }
}
function saveCart(cart) {
  localStorage.setItem("litera-cart", JSON.stringify(cart));
  updateBadge();
}

function addToCart(id) {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCart(cart);
}

function removeFromCart(id) {
  const cart = getCart();
  delete cart[id];
  saveCart(cart);
  renderCart();
}

function updateBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const total = Object.values(getCart()).reduce((s, n) => s + n, 0);
  badge.textContent = total;
  badge.style.display = total ? "inline-flex" : "none";
}

function renderCart() {
  const box = document.getElementById("cart-items");
  if (!box) return;
  const cart = getCart();
  const ids = Object.keys(cart);
  if (!ids.length) {
    box.innerHTML = `<p class="empty">Корзина пуста. Добавьте книги из каталога.</p>`;
    document.getElementById("cart-total").textContent = "";
    return;
  }
  let total = 0;
  box.innerHTML = ids.map(id => {
    const book = BOOKS.find(b => b.id === Number(id));
    const qty = cart[id];
    total += book.price * qty;
    return `<div class="cart-line">
      <span>${book.title} × ${qty}</span>
      <span>${book.price * qty} ₼
        <button class="btn-remove" onclick="removeFromCart(${id})" title="Удалить">✕</button>
      </span>
    </div>`;
  }).join("");
  document.getElementById("cart-total").textContent = `Итого: ${total} ₼`;
}

function toggleCart() {
  const panel = document.getElementById("cart-panel");
  panel.classList.toggle("open");
  if (panel.classList.contains("open")) renderCart();
}

/* ---------- Главная страница ---------- */

function initHome() {
  if (document.getElementById("featured-grid"))
    renderBooks(BOOKS.filter(b => b.featured), "featured-grid");
  if (document.getElementById("new-grid"))
    renderBooks(BOOKS.filter(b => b.isNew), "new-grid");
}

/* ---------- Форма обратной связи ---------- */

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.querySelector("#cf-name").value.trim();
    const email = form.querySelector("#cf-email").value.trim();
    const msg = form.querySelector("#cf-message").value.trim();
    const note = document.getElementById("form-note");
    if (!name || !email.includes("@") || msg.length < 5) {
      note.textContent = "Проверьте поля: имя, корректный e-mail и текст сообщения.";
      note.className = "note error";
      return;
    }
    note.textContent = `Спасибо, ${name}! Сообщение отправлено.`;
    note.className = "note ok";
    form.reset();
  });
}

/* ---------- Запуск ---------- */
document.addEventListener("DOMContentLoaded", () => {
  updateBadge();
  initHome();
  initCatalog();
  initContactForm();
});
