import Component from '../core/Component.js';
import { getCart, getCartTotal, getCartCount, updateQuantity, removeFromCart } from '../services/cart.js';
import Breadcrumb from '../components/Breadcrumb.js';

export default class Checkout extends Component {
    render() {
        const cart = getCart();
        const quantity = getCartCount();
        const itemTotal = getCartTotal();

        if (cart.length === 0) {
            return `
                <div class="page-checkout">
                    <main class="container">
                        ${new Breadcrumb({ items: [{ text: 'Home', link: '#/' }, { text: 'Books', link: '#/books' }, { text: 'Checkout' }] }).render()}
                        <h1 class="heading-primary" style="margin-top: 1rem;">Your bag is empty</h1>
                        <a href="#/books" class="btn btn--primary" style="margin-top: 1rem;">Continue Shopping</a>
                    </main>
                </div>
            `;
        }

        return `
            <div class="page-checkout">
                <main class="container">
                    ${new Breadcrumb({ items: [{ text: 'Home', link: '#/' }, { text: 'Books', link: '#/books' }, { text: 'Checkout' }] }).render()}
                    
                    <h1 class="heading-primary" style="margin-top: 1rem;">Your bag</h1>

                    <div class="checkout-grid">
                        
                        <!-- Left column: Cart Items -->
                        <section class="cart-items" aria-label="Cart Items">
                            ${cart.map(item => `
                                <article class="cart-item" data-id="${item.book.id}">
                                    <div class="cart-item__cover" style="background-color: ${item.book.coverColor}"></div>
                                    <div class="cart-item__details">
                                        <h3 class="cart-item__title">${item.book.title}</h3>
                                        <p class="cart-item__author">${item.book.author}</p>
                                        <button class="cart-item__remove btn-remove">Remove</button>
                                    </div>
                                    <div class="cart-item__quantity">
                                        <button class="cart-item__quantity-btn btn-decrease">-</button>
                                        <span class="cart-item__quantity-val">${item.quantity}</span>
                                        <button class="cart-item__quantity-btn btn-increase">+</button>
                                    </div>
                                    <div class="cart-item__price">$${(item.book.price * item.quantity).toFixed(2)}</div>
                                </article>
                            `).join('')}
                        </section>

                        <!-- Right column: Order Summary -->
                        <aside class="order-summary">
                            <h2 class="order-summary__title">Order summary</h2>
                            
                            <div class="order-summary__row">
                                <span>Subtotal (${quantity} items)</span>
                                <span>$${itemTotal.toFixed(2)}</span>
                            </div>
                            <div class="order-summary__row">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            
                            <div class="order-summary__row order-summary__row--total">
                                <span>Total</span>
                                <span class="order-summary__total-val">$${itemTotal.toFixed(2)}</span>
                            </div>

                            <button class="btn btn--primary order-summary__btn" onclick="alert('Proceeding to Checkout!')">Checkout</button>
                            <p class="order-summary__note">You'll be asked to sign in to complete your order.</p>
                        </aside>

                    </div>
                </main>
            </div>
        `;
    }

    afterRender() {
        const cartItems = document.querySelectorAll('.cart-item');
        
        cartItems.forEach(itemEl => {
            const id = itemEl.getAttribute('data-id');
            
            itemEl.querySelector('.btn-remove').addEventListener('click', () => {
                removeFromCart(id);
                this.setState({});
            });
            
            itemEl.querySelector('.btn-decrease').addEventListener('click', () => {
                const currentQty = parseInt(itemEl.querySelector('.cart-item__quantity-val').textContent);
                updateQuantity(id, currentQty - 1);
                this.setState({});
            });
            
            itemEl.querySelector('.btn-increase').addEventListener('click', () => {
                const currentQty = parseInt(itemEl.querySelector('.cart-item__quantity-val').textContent);
                updateQuantity(id, currentQty + 1);
                this.setState({});
            });
        });
    }
}
