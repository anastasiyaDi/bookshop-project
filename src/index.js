require('./styles/main.css');

const Header = require('./components/Header');
const Slider = require('./components/Slider');
const CategoryList = require('./components/CategoryList');

const app = document.getElementById('app');

Header(app);
Slider(app);
CategoryList(app);