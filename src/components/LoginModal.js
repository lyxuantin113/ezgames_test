import Component from '../core/Component.js';

export default class LoginModal extends Component {
    render() {
        return `
            <div class="login-modal" id="login-modal">
                <div class="login-modal__backdrop" id="login-modal-backdrop"></div>
                <div class="login-modal__content">
                    <button class="login-modal__close" id="login-modal-close">×</button>
                    
                    <div class="login-modal__logo">P</div>
                    
                    <h2 class="heading-secondary login-modal__title">Welcome back</h2>
                    <p class="login-modal__subtitle">Sign in to access your bag, orders and wishlist.</p>
                    
                    <form class="login-modal__form" onsubmit="event.preventDefault();">
                        <div class="form-group">
                            <label class="text-overline">Email</label>
                            <input type="email" placeholder="you@example.com" class="form-input">
                        </div>
                        <div class="form-group">
                            <label class="text-overline">Password</label>
                            <input type="password" placeholder="••••••••" class="form-input">
                        </div>
                        <button type="submit" class="btn btn--primary login-modal__submit">Sign in</button>
                    </form>
                    
                    <div class="login-modal__footer">
                        New here? <a href="#" class="login-modal__link">Create an account</a>
                    </div>
                </div>
            </div>
        `;
    }

    afterRender() {
        const modal = document.getElementById('login-modal');
        const backdrop = document.getElementById('login-modal-backdrop');
        const closeBtn = document.getElementById('login-modal-close');

        const openModal = () => modal.classList.add('login-modal--visible');
        const closeModal = () => modal.classList.remove('login-modal--visible');

        // Listen for global custom event
        window.addEventListener('open-login-modal', openModal);

        // Click handlers to close
        backdrop.addEventListener('click', closeModal);
        closeBtn.addEventListener('click', closeModal);
    }
}
