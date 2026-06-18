import Component from '../core/Component.js';
import { books, genres } from '../services/data.js';
import BookCard from '../components/BookCard.js';
import Breadcrumb from '../components/Breadcrumb.js';

export default class Books extends Component {
    constructor(props) {
        super(props);
        
        // Setup state
        const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
        const genreFromUrl = urlParams.get('genre') || 'all';

        this.state = {
            activeGenre: genreFromUrl,
            sortBy: 'featured' // 'featured', 'price-asc', 'price-desc', 'rating-desc'
        };
    }

    getFilteredAndSortedBooks() {
        // Filter
        let filtered = books;
        if (this.state.activeGenre !== 'all') {
            filtered = books.filter(b => b.genre === this.state.activeGenre);
        }

        // Sort
        return filtered.sort((a, b) => {
            if (this.state.sortBy === 'price-asc') return a.price - b.price;
            if (this.state.sortBy === 'price-desc') return b.price - a.price;
            if (this.state.sortBy === 'rating-desc') return b.rating - a.rating;
            // 'featured' logic (for demo, just push featured tags to front, or return original id order)
            const aFeatured = a.tags.includes('featured') ? 1 : 0;
            const bFeatured = b.tags.includes('featured') ? 1 : 0;
            if (aFeatured !== bFeatured) return bFeatured - aFeatured;
            return a.id.localeCompare(b.id); // original order fallback
        });
    }

    renderGridHtml() {
        const resultBooks = this.getFilteredAndSortedBooks();
        if (resultBooks.length === 0) {
            return `<p style="grid-column: 1 / -1; text-align: center; padding: 3rem 0; color: var(--color-text-secondary);">No books found in this category.</p>`;
        }
        return resultBooks.map(b => new BookCard(b).render()).join('');
    }

    render() {
        const resultBooks = this.getFilteredAndSortedBooks();

        return `
            <div class="page-books">
                <main class="container">
                    ${new Breadcrumb({ items: [{ text: 'Home', link: '#/' }, { text: 'Books' }] }).render()}

                    <header class="books-header">
                        <h1 class="heading-primary" style="margin-bottom: 0;">All books</h1>
                        <p class="books-subtitle">${books.length} titles in the collection</p>
                    </header>

                    <section class="books-controls" aria-label="List Controls">
                        <div class="books-tabs" id="books-tabs">
                            <button class="books-tab ${this.state.activeGenre === 'all' ? 'active' : ''}" data-genre="all">All</button>
                            ${genres.map(g => `
                                <button class="books-tab ${this.state.activeGenre === g.id ? 'active' : ''}" data-genre="${g.id}">
                                    ${g.name}
                                </button>
                            `).join('')}
                        </div>

                        <div class="books-sort">
                            <span>Sort by</span>
                            <select class="books-sort-select" id="books-sort-select">
                                <option value="featured" ${this.state.sortBy === 'featured' ? 'selected' : ''}>Featured</option>
                                <option value="price-asc" ${this.state.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                                <option value="price-desc" ${this.state.sortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
                                <option value="rating-desc" ${this.state.sortBy === 'rating-desc' ? 'selected' : ''}>Top Rated</option>
                            </select>
                        </div>
                    </section>

                    <section class="books-grid" id="books-grid" aria-label="Book List">
                        ${this.renderGridHtml()}
                    </section>
                </main>
            </div>
        `;
    }

    afterRender() {
        const grid = document.getElementById('books-grid');
        const tabsContainer = document.getElementById('books-tabs');
        const sortSelect = document.getElementById('books-sort-select');

        // Handle Tab clicks
        if (tabsContainer) {
            tabsContainer.addEventListener('click', (e) => {
                const tab = e.target.closest('.books-tab');
                if (tab) {
                    const genre = tab.dataset.genre;
                    // Update URL silently
                    if (genre === 'all') {
                        window.history.pushState({}, '', '#/books');
                    } else {
                        window.history.pushState({}, '', '#/books?genre=' + genre);
                    }
                    // Update UI state and re-render
                    this.setState({ activeGenre: genre });
                }
            });
        }

        // Handle Sort changes
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.setState({ sortBy: e.target.value });
            });
        }
    }
}
