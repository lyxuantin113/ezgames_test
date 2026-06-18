import Component from '../core/Component.js';
import BookCard from '../components/BookCard.js';
import { genres, getFeaturedBooks, getBestsellerBooks, getNewArrivals } from '../services/data.js';

export default class Home extends Component {
    constructor(props) {
        super(props);
        this.state = { slideIndex: 0 };
        
        this.slides = [
            {
                overline: 'STAFF FAVOURITES',
                title: 'The shelves<br>we keep<br>coming back to',
                desc: 'Our booksellers pick the titles they can\'t stop pressing into customers\' hands.',
                color: 'var(--color-card-green)'
            },
            {
                overline: 'WINTER READING',
                title: 'Cozy up<br>with a<br>good book',
                desc: 'Discover stories that warm the heart during the colder months.',
                color: 'var(--color-card-blue)'
            },
            {
                overline: 'NEW YEAR, NEW STORIES',
                title: 'Fresh pages<br>for a<br>fresh start',
                desc: 'Kick off your reading goals with our most anticipated releases.',
                color: 'var(--color-card-purple)'
            }
        ];
    }

    renderBooksList(books) {
        return `<div class="books-grid">
            ${books.map(book => new BookCard(book).render()).join('')}
        </div>`;
    }

    render() {
        const featuredBooks = getFeaturedBooks();
        const bestsellerBooks = getBestsellerBooks();
        const newArrivals = getNewArrivals();
        const currentSlideData = this.slides[this.state.slideIndex];

        return `
            <div class="page-home">
                
                <!-- 1. Slider / Hero -->
                <section class="hero container" id="hero-slider-container">
                    <div class="hero__content" style="background-color: ${currentSlideData.color}; transition: background-color 0.3s ease;">
                        <p class="text-overline hero__overline">${currentSlideData.overline}</p>
                        <h1 class="hero__title">${currentSlideData.title}</h1>
                        <p class="hero__desc">${currentSlideData.desc}</p>
                        <a href="#/books" class="btn btn--yellow hero__btn">Browse bestsellers</a>
                        
                        <!-- Arrows for slider -->
                        <button class="hero__arrow hero__arrow--left" id="hero-arrow-left">‹</button>
                        <button class="hero__arrow hero__arrow--right" id="hero-arrow-right">›</button>
                        
                        <!-- Dots -->
                        <div class="hero__dots">
                            ${this.slides.map((_, idx) => `
                                <span class="hero__dot ${idx === this.state.slideIndex ? 'hero__dot--active' : ''}" data-index="${idx}"></span>
                            `).join('')}
                        </div>
                    </div>
                </section>

                <!-- 2. Browse by genre -->
                <section class="genres container section-padding">
                    <p class="text-overline">FIND YOUR SHELF</p>
                    <h2 class="heading-primary">Browse by genre</h2>
                    
                    <div class="genres__grid">
                        ${genres.slice(0, 6).map(g => `
                            <a href="#/books?genre=${g.id}" class="genre-card" style="background-color: ${g.color}">
                                <h3 class="genre-card__title">${g.name}</h3>
                                <p class="genre-card__count">${g.count} titles</p>
                            </a>
                        `).join('')}
                    </div>
                </section>

                <!-- 3. Featured this month -->
                <section class="featured container section-padding">
                    <div class="section-header">
                        <div>
                            <p class="text-overline">EDITOR'S PICKS</p>
                            <h2 class="heading-primary">Featured this month</h2>
                        </div>
                        <a href="#/books" class="view-all">View all →</a>
                    </div>
                    ${this.renderBooksList(featuredBooks)}
                </section>

                <!-- 4. Promo Banner -->
                <section class="promo container section-padding">
                    <div class="promo__card">
                        <div class="promo__content">
                            <p class="text-overline promo__overline">THE READING ROOM</p>
                            <h2 class="promo__title">Free shipping on<br>every order over $35</h2>
                            <p class="promo__desc">Plus 15% off your first month and a weekly recommendation picked just for you.</p>
                        </div>
                        <button class="btn btn--yellow promo__btn">Join free</button>
                    </div>
                </section>

                <!-- 5. Bestsellers -->
                <section class="featured container section-padding">
                    <div class="section-header">
                        <div>
                            <p class="text-overline">TOP RATED</p>
                            <h2 class="heading-primary">Bestsellers</h2>
                        </div>
                        <a href="#/books" class="view-all">View all →</a>
                    </div>
                    ${this.renderBooksList(bestsellerBooks)}
                </section>

                <!-- 6. New arrivals -->
                <section class="featured container section-padding">
                    <div class="section-header">
                        <div>
                            <p class="text-overline">JUST IN</p>
                            <h2 class="heading-primary">New arrivals</h2>
                        </div>
                        <a href="#/books" class="view-all">View all →</a>
                    </div>
                    ${this.renderBooksList(newArrivals)}
                </section>

            </div>
        `;
    }

    afterRender() {
        const leftArrow = document.getElementById('hero-arrow-left');
        const rightArrow = document.getElementById('hero-arrow-right');
        const dots = document.querySelectorAll('.hero__dot');

        const updateSlide = (newIndex) => {
            let idx = newIndex;
            if (idx < 0) idx = this.slides.length - 1;
            if (idx >= this.slides.length) idx = 0;
            
            this.setState({ slideIndex: idx });
        };

        if (leftArrow) {
            leftArrow.addEventListener('click', () => updateSlide(this.state.slideIndex - 1));
        }

        if (rightArrow) {
            rightArrow.addEventListener('click', () => updateSlide(this.state.slideIndex + 1));
        }

        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const idx = parseInt(e.target.getAttribute('data-index'));
                updateSlide(idx);
            });
        });
    }
}
