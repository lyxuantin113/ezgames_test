import Component from '../core/Component.js';

export default class BookCard extends Component {
    render() {
        const { 
            id, title, author, price, originalPrice, 
            rating, badge, coverColor = 'var(--color-card-green)' 
        } = this.props;

        const badgeHtml = badge 
            ? `<div class="book-card__badge ${badge === 'NEW' ? 'book-card__badge--new' : ''}">${badge}</div>` 
            : '';

        const originalPriceHtml = originalPrice 
            ? `<span class="book-card__price-original">$${originalPrice.toFixed(2)}</span>` 
            : '';

        return `
            <article class="book-card">
                <a href="#/detail/${id}" style="text-decoration: none; color: inherit; display: contents;">
                    <figure class="book-card__cover-wrapper" style="margin: 0;">
                    ${badgeHtml}
                    <div class="book-card__cover" style="background-color: ${coverColor};">
                        <div class="book-card__cover-text">
                            <h3 class="book-card__cover-title">${title}</h3>
                            <p class="book-card__cover-author">${author}</p>
                        </div>
                    </div>
                    </figure>
                    <div class="book-card__info">
                    <h3 class="book-card__title">${title}</h3>
                    <p class="book-card__author">${author}</p>
                    <div class="book-card__meta">
                        <div class="book-card__pricing">
                            <span class="book-card__price">$${price.toFixed(2)}</span>
                            ${originalPriceHtml}
                        </div>
                        <div class="book-card__rating">
                            <span class="book-card__star">★</span> ${rating.toFixed(1)}
                        </div>
                    </div>
                    </div>
                </a>
            </article>
        `;
    }
}
