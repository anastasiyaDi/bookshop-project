module.exports = function BookCard(container, book) {
  const { volumeInfo, saleInfo, id } = book;

  // Данные из API
  const cover = volumeInfo.imageLinks?.thumbnail || 'https://via.placeholder.com/128x192?text=No+Image';
  const title = volumeInfo.title || 'Без названия';
  const authors = volumeInfo.authors?.join(', ') || 'Автор не указан';
  const rating = volumeInfo.averageRating || 0;
  const reviewCount = volumeInfo.ratingsCount || 0;
  const description = volumeInfo.description?.slice(0, 100) + '...' || 'Описание отсутствует';
  const price = saleInfo?.retailPrice?.amount ? `$${saleInfo.retailPrice.amount}` : 'Цена не указана';

  // Создаём карточку
  const card = document.createElement('div');
  card.className = 'book-card';
  card.dataset.id = id;

  // Рендерим звёзды рейтинга
  const stars = '⭐'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating));

  card.innerHTML = `
    <img src="${cover}" alt="${title}" class="book-card__cover">
    <div class="book-card__content">
      <p class="book-card__authors">${authors}</p>
      <h3 class="book-card__title">${title}</h3>
      <div class="book-card__rating">
        <span>${stars}</span>
        <span class="book-card__reviews">${reviewCount.toLocaleString()} отзывов</span>
      </div>
      <p class="book-card__description">${description}</p>
      <p class="book-card__price">${price}</p>
      <button class="book-card__btn">В корзину</button>
    </div>
  `;

  // Проверяем, есть ли книга в корзине
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const isInCart = cart.some(item => item.id === id);
  const btn = card.querySelector('.book-card__btn');
  if (isInCart) {
    btn.textContent = 'В корзине';
    btn.style.background = '#28a745';
    btn.disabled = true;
  }

  // Обработчик добавления в корзину
  btn.addEventListener('click', () => {
    addToCart({ id, title, authors, cover, price });
    btn.textContent = 'В корзине';
    btn.style.background = '#28a745';
    btn.disabled = true;
    updateCartCounter();
  });

  container.appendChild(card);
};

// Функция добавления в корзину
function addToCart(book) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(book);
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Функция обновления счётчика корзины (глобальная)
window.updateCartCounter = function() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const counter = document.querySelector('.cart-count');
  if (counter) {
    counter.textContent = cart.length;
  }
};