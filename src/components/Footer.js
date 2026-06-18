import Component from '../core/Component.js';

export default class Footer extends Component {
    render() {
        return `
            <footer class="footer">
                <div class="container footer__container">
                    <div class="footer__brand">
                        <div class="footer__logo">
                            <span class="footer__logo-icon">P</span>
                            <span class="footer__logo-text">Pages & Co.</span>
                        </div>
                        <p class="footer__desc">An independent bookshop for readers who like to take their time. Open since 1998.</p>
                        <div class="footer__socials">
                            <a href="#" class="footer__social">In</a>
                            <a href="#" class="footer__social">X</a>
                            <a href="#" class="footer__social">f</a>
                        </div>
                    </div>

                    <div class="footer__links">
                        <h4 class="text-overline footer__title">Shop</h4>
                        <ul class="footer__list">
                            <li><a href="#">New arrivals</a></li>
                            <li><a href="#">Bestsellers</a></li>
                            <li><a href="#">Fiction</a></li>
                            <li><a href="#">Children</a></li>
                            <li><a href="#">Gift cards</a></li>
                        </ul>
                    </div>

                    <div class="footer__links">
                        <h4 class="text-overline footer__title">About</h4>
                        <ul class="footer__list">
                            <li><a href="#">Our story</a></li>
                            <li><a href="#">Events</a></li>
                            <li><a href="#">Visit the shop</a></li>
                            <li><a href="#">Journal</a></li>
                        </ul>
                    </div>

                    <div class="footer__links">
                        <h4 class="text-overline footer__title">Help</h4>
                        <ul class="footer__list">
                            <li><a href="#">Shipping</a></li>
                            <li><a href="#">Returns</a></li>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>

                    <div class="footer__newsletter">
                        <h4 class="text-overline footer__title">The Reading Room</h4>
                        <p>One handpicked recommendation in your inbox each week.</p>
                        <form class="footer__form" onsubmit="event.preventDefault();">
                            <input type="email" placeholder="Email address" class="footer__input">
                            <button type="submit" class="btn btn--yellow footer__submit">Join</button>
                        </form>
                    </div>
                </div>
            </footer>
        `;
    }
}
