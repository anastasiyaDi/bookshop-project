module.exports = function Header(container) {
  const header = document.createElement('header');
  header.className = 'header';
  header.innerHTML = `
    <div class="container">
      <div class="header__inner">
        <a class="logo">Bookshop</a>
        <div class="nav">
          <a class="nav__link">Books</a>
          <a class="nav__link">Audiobooks</a>
          <a class="nav__link">Stationery & Gifts</a>
          <a class="nav__link">Blog</a>
        </div>
        <div class="header__actions">
          <button class="header__btn">👤</button>
          <button class="header__btn">🔍</button>
          <button class="header__btn cart-btn">🛒 <span class="cart-count">0</span></button>
        </div>
      </div>
    </div>
  `;
  container.appendChild(header);

  // Обновляем счётчик при загрузке
  window.updateCartCounter();
};