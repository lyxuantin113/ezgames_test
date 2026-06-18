import Component from '../core/Component.js';
import { getCartCount } from '../services/cart.js';

export default class Header extends Component {
    render() {
        return `
            <header class="header">
                <div class="container header__container">
                    <a href="#/" class="header__logo">
                        <span class="header__logo-icon">P</span>
                        <span class="header__logo-text">Pages & Co.</span>
                    </a>
                    
                    <nav class="header__nav">
                        <a href="#/" class="header__nav-link">Home</a>
                        <a href="#/books" class="header__nav-link">Shop All</a>
                        <a href="#/books?genre=fiction" class="header__nav-link">Fiction</a>
                        <a href="#/books?genre=mystery" class="header__nav-link">Mystery</a>
                        <a href="#/books?genre=children" class="header__nav-link">Children</a>
                        <a href="#/books?genre=poetry" class="header__nav-link">Poetry</a>
                    </nav>

                    <div class="header__actions">
                        <div class="header__search">
                            <input type="text" placeholder="Search titles, authors..." class="header__search-input">
                        </div>
                        <button class="btn btn--secondary header__signin-btn" id="header-signin-btn">Sign in</button>
                        <a href="#/checkout" class="btn btn--primary header__bag-btn">
                            Bag <span class="header__bag-count" id="header-bag-count">${getCartCount()}</span>
                        </a>
                        <button class="header__menu-btn" id="header-menu-btn" aria-label="Menu">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                        </button>
                    </div>
                </div>

                <!-- Mobile Menu -->
                <div class="header__mobile-menu" id="header-mobile-menu">
                    <div class="header__mobile-search">
                        <input type="text" placeholder="Search titles, authors..." class="header__search-input" style="width: 100%;">
                    </div>
                    <nav class="header__mobile-nav">
                        <a href="#/" class="header__nav-link">Home</a>
                        <a href="#/books" class="header__nav-link">Shop All</a>
                        <a href="#/books?genre=fiction" class="header__nav-link">Fiction</a>
                        <a href="#/books?genre=mystery" class="header__nav-link">Mystery</a>
                        <a href="#/books?genre=children" class="header__nav-link">Children</a>
                        <a href="#/books?genre=poetry" class="header__nav-link">Poetry</a>
                    </nav>
                </div>
            </header>
        `;
    }

    afterRender() {
        const signinBtn = document.getElementById('header-signin-btn');
        if (signinBtn) {
            signinBtn.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('open-login-modal'));
            });
        }

        const menuBtn = document.getElementById('header-menu-btn');
        const mobileMenu = document.getElementById('header-mobile-menu');
        const menuIconSVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
        const closeIconSVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');
                if (mobileMenu.classList.contains('active')) {
                    document.body.style.overflow = 'hidden';
                    menuBtn.innerHTML = closeIconSVG;
                } else {
                    document.body.style.overflow = '';
                    menuBtn.innerHTML = menuIconSVG;
                }
            });

            // Close menu when clicking a link
            const mobileLinks = mobileMenu.querySelectorAll('a');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                    menuBtn.innerHTML = menuIconSVG;
                });
            });
        }

        window.addEventListener('cart-updated', () => {
            const bagCountEl = document.getElementById('header-bag-count');
            if (bagCountEl) {
                bagCountEl.textContent = getCartCount();
            }
        });

        // Hide header on scroll down, show on scroll up
        let lastScrollTop = 0;
        const headerEl = document.querySelector('.header');
        
        window.addEventListener('scroll', () => {
            if (!headerEl) return;
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            if (scrollTop > lastScrollTop && scrollTop > 60) {
                headerEl.classList.add('header--hidden');
            } else {
                headerEl.classList.remove('header--hidden');
            }
            lastScrollTop = scrollTop;
        });
    }
}
