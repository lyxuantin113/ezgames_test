import Component from '../core/Component.js';
import { books } from '../services/data.js';
import BookCard from '../components/BookCard.js';
import Breadcrumb from '../components/Breadcrumb.js';
import { addToCart } from '../services/cart.js';

export default class Detail extends Component {
    render() {
        const bookId = this.props.id;
        const book = books.find(b => b.id === bookId) || books[0]; 
        
        // Detailed info
        const genre = book.genre ? book.genre.toUpperCase() : 'FICTION';
        const pages = book.pages || 312;
        const year = book.year || 2023;
        const desc = book.desc || "No description available.";
        const format = book.format || "Paperback";
        const publisher = book.publisher || "Independent";
        const language = book.language || "English";
        const isbn = book.isbn || "N/A";

        const similarBooks = books
            .filter(b => b.genre === book.genre && b.id !== book.id)
            .slice(0, 5);

        const originalPriceHtml = book.originalPrice 
            ? `<span class="detail-price-original">$${book.originalPrice.toFixed(2)}</span>` 
            : '';

        return `
            <div class="page-detail">
                <main class="container">
                    ${new Breadcrumb({ items: [{ text: 'Home', link: '#/' }, { text: 'Books', link: '#/books' }, { text: book.title }] }).render()}

                    <section class="detail-content">
                        <figure class="detail-cover-wrapper" style="margin: 0;">
                            <div class="detail-cover" style="background-color: ${book.coverColor}">
                                <div>
                                    <h2 class="detail-cover-title">${book.title}</h2>
                                    <p class="detail-cover-author">${book.author}</p>
                                </div>
                            </div>
                        </figure>

                        <article class="detail-info">
                            <span class="detail-genre-tag">${genre}</span>
                            <h1 class="detail-title">${book.title}</h1>
                            <p class="detail-author">by ${book.author}</p>
                            
                            <div class="detail-meta-top">
                                <span><span class="detail-star">★</span> ${book.rating.toFixed(1)}</span>
                                <span>·</span>
                                <span>${pages} pages</span>
                                <span>·</span>
                                <span>${year}</span>
                            </div>

                            <div class="detail-pricing">
                                <span class="detail-price">$${book.price.toFixed(2)}</span>
                                ${originalPriceHtml}
                            </div>

                            <p class="detail-desc">${desc}</p>

                            <div class="detail-actions">
                                <button id="btn-add-to-bag" class="btn btn--primary" style="padding: 0.75rem 2rem;">
                                    Add to bag — $${book.price.toFixed(2)}
                                </button>
                                <button class="btn-wishlist">
                                    <span>♡</span> Wishlist
                                </button>
                            </div>

                            <div class="detail-specs">
                                <div class="spec-item">
                                    <span class="spec-label">FORMAT</span>
                                    <span class="spec-value">${format}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">PAGES</span>
                                    <span class="spec-value">${pages}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">PUBLISHED</span>
                                    <span class="spec-value">${year}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">PUBLISHER</span>
                                    <span class="spec-value">${publisher}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">LANGUAGE</span>
                                    <span class="spec-value">${language}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">ISBN</span>
                                    <span class="spec-value">${isbn}</span>
                                </div>
                            </div>
                        </article>
                    </section>

                    <section class="similar-section" aria-label="Similar Books">
                        <h2 class="heading-secondary">You may also like</h2>
                        <div class="similar-grid">
                            ${similarBooks.map(b => new BookCard(b).render()).join('')}
                        </div>
                    </section>
                </main>
            </div>
        `;
    }

    afterRender() {
        const btnAdd = document.getElementById('btn-add-to-bag');
        if (btnAdd) {
            btnAdd.addEventListener('click', () => {
                const bookId = this.props.id;
                const book = books.find(b => b.id === bookId) || books[0];
                addToCart(book, 1);
                
                const originalText = btnAdd.innerHTML;
                btnAdd.textContent = 'Added to bag ✓';
                btnAdd.style.backgroundColor = 'var(--color-card-green)';
                
                setTimeout(() => {
                    btnAdd.innerHTML = originalText;
                    btnAdd.style.backgroundColor = '';
                }, 2000);
            });
        }
    }
}
