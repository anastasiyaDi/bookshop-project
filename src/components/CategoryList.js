const BookCard = require('./BookCard');
const API_KEY = "AIzaSyADlUt2SiZnPSWJJNyA22oJygEfVGSFKSw";

module.exports = function CategoryList(container) {
  const section = document.createElement('section');
  section.className = 'books-section';
  section.innerHTML = `
    <div class="container">
      <div class="books-layout">
        <div class="sidebar">
          <ul class="category-list">
            <li class="category-item active" data-query="subject:Bestsellers">Bestsellers</li>
            <li class="category-item" data-query="subject:Art">Art & Fashion</li>
            <li class="category-item" data-query="subject:Biography">Biography</li>
            <li class="category-item" data-query="subject:Business">Business</li>
            <li class="category-item" data-query="subject:Architecture">Architecture</li>
            <li class="category-item" data-query="subject:Crafts & Hobbies">Crafts & Hobbies</li>
            <li class="category-item" data-query="subject:Drama">Drama</li>
            <li class="category-item" data-query="subject:Fiction">Fiction</li>
            <li class="category-item" data-query="subject:Cooking">Food & Drink</li>
            <li class="category-item" data-query="subject:Health & Fitness">Health & Wellbeing</li>
            <li class="category-item" data-query="subject:History">History & Politics</li>
            <li class="category-item" data-query="subject:Humor">Humor</li>
            <li class="category-item" data-query="subject:Poetry">Poetry</li>
            <li class="category-item" data-query="subject:Psychology">Psychology</li>
            <li class="category-item" data-query="subject:Science">Science</li>
            <li class="category-item" data-query="subject:Technology">Technology</li>
            <li class="category-item" data-query="subject:Travel">Travel & Maps</li>

          </ul>
        </div>
        <div class="books-grid" id="books-grid"></div>
      </div>
    </div>
  `;
  container.appendChild(section);

  const grid = section.querySelector('#books-grid');
  const items = section.querySelectorAll('.category-item');

  loadBooks('subject:Bestsellers');

  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      loadBooks(item.dataset.query);
    });
  });

  async function loadBooks(query) {
    grid.innerHTML = "Loading...";
    try {
      const url = `https://www.googleapis.com/books/v1/volumes?q=${query}&key=${API_KEY}&maxResults=6`;
      const res = await fetch(url);
      const data = await res.json();
      grid.innerHTML = "";
      if (data.items) data.items.forEach(book => BookCard(grid, book));
    } catch (e) {
      grid.innerHTML = "Error";
    }
  }
};