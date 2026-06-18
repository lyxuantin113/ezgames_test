import Router from './core/Router.js';
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import LoginModal from './components/LoginModal.js';
import Home from './pages/Home.js';
import Books from './pages/Books.js';
import Detail from './pages/Detail.js';
import Checkout from './pages/Checkout.js';

// Render Global Components
const header = new Header();
document.getElementById('header-root').innerHTML = header.render();
header.afterRender();

const footer = new Footer();
document.getElementById('footer-root').innerHTML = footer.render();
footer.afterRender();

const loginModal = new LoginModal();
document.getElementById('modal-root').innerHTML = loginModal.render();
loginModal.afterRender();

// Router
const router = new Router();

// Register Routes
router.addRoute('/', Home);
router.addRoute('/books', Books);
router.addRoute('/detail/:id', Detail);
router.addRoute('/checkout', Checkout);

router.navigate();

