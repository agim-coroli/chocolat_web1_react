import { useEffect, useRef } from 'react';
import chocolat_noisette from './images/chocolat_noisette.mp4';
import table_chocolat_different from './images/table_chocolat_different.jpg';
import gateau_choco_fondant from '../../assets/images/gateau_choco_fondant.jpg';
import pancake_fruits from './images/pancake_fruits.jpg';
import pile_pancake_fruits from './images/pile_pancake_fruits.jpg';
import dessert_creme_fruit from './images/dessert_creme_fruit.jpg';
import tarte_framboise_plate from '../../assets/images/tarte_framboise_plate.jpg';
import chocolat_noir_belge from './images/chocolat_noir_belge.jpg';
import brownie_choco from './images/brownie_choco.jpg';
import mousse_chocolat from './images/mousse_chocolat.jpg';

import './Home.css';

export default function Home() {
    const videoRef = useRef(null);
    const gifWrapperRef = useRef(null);
    const titleRef = useRef(null);
    const btnRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        const gifWrapper = gifWrapperRef.current;
        const container = titleRef.current;
        const btn = btnRef.current;

        container.style.opacity = '0';
        btn.style.cursor = 'none';
        setTimeout(() => {
            video.classList.add('home__video--fade-out');
            gifWrapper.classList.add('home__gif-wrapper--fade-in');

            setTimeout(() => {
                video.style.display = 'none';
                const text = "Découvrez l'univers du chocolat";
                container.textContent = '';
                container.style.opacity = '1';

                [...text].forEach((char, i) => {
                    const span = document.createElement('span');
                    span.innerHTML = char === ' ' ? '&nbsp;' : char;
                    span.className = 'home__letter';
                    container.appendChild(span);

                    setTimeout(() => {
                        span.style.opacity = '1';
                        span.style.transform = 'scale(1) translateY(0) rotateX(0deg)';

                        // Afficher le bouton après l'animation du dernier caractère
                        if (i === text.length - 1) {
                            setTimeout(() => {
                                btn.classList.add('home__scroll-indicator--visible');
                                btn.style.cursor = 'pointer';
                            }, 500);
                        }
                    }, 100 * i);
                });
            }, 1000);
        }, 5000);

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: window.innerHeight,
                left: 0,
                behavior: 'smooth',
            });
        });

        return () => {
            btn.removeEventListener('click', () => { });
        };
    }, []);

    // Animation au scroll avec IntersectionObserver pour blog-card
    useEffect(() => {
        const animateBoxes = document.querySelectorAll('.blog-card--animate');

        if (animateBoxes.length === 0) return;

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('blog-card--fadeInUp');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        animateBoxes.forEach(function (box) {
            observer.observe(box);
        });

        // Cleanup
        return () => {
            animateBoxes.forEach(function (box) {
                observer.unobserve(box);
            });
        };
    }, []);

    // Animation au scroll avec IntersectionObserver pour testimony
    useEffect(() => {
        const elements = document.querySelectorAll('.home__main__testimony__image--animate, .home__main__testimony__content--animate');

        if (elements.length === 0) return;

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const effect = el.getAttribute('data-animate-effect');
                    const isImage = el.classList.contains('home__main__testimony__image--animate');
                    const isContent = el.classList.contains('home__main__testimony__content--animate');

                    if (!isImage && !isContent) return;

                    const prefix = isImage ? 'home__main__testimony__image--' : 'home__main__testimony__content--';
                    const effectClass =
                        effect === 'fadeIn' ? prefix + 'fadeIn' :
                            effect === 'fadeInLeft' ? prefix + 'fadeInLeft' :
                                effect === 'fadeInRight' ? prefix + 'fadeInRight' :
                                    prefix + 'fadeInUp';

                    el.classList.add(effectClass, prefix + 'fast');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        elements.forEach(function (el) {
            observer.observe(el);
        });

        // Cleanup
        return () => {
            elements.forEach(function (el) {
                observer.unobserve(el);
            });
        };
    }, []);

    // Initialisation de VanillaTilt et animations pour menu
    useEffect(() => {
        // Charger VanillaTilt depuis CDN
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/vanilla-tilt/1.7.2/vanilla-tilt.min.js';
        script.async = true;

        script.onload = () => {
            // Initialiser VanillaTilt
            if (typeof window.VanillaTilt !== 'undefined') {
                const tiltElements = document.querySelectorAll('[data-tilt]');
                if (tiltElements.length > 0) {
                    window.VanillaTilt.init(tiltElements, {
                        max: 25,
                        speed: 1000,
                        glare: true,
                        'max-glare': 0.3,
                        scale: 1,
                        perspective: 1000,
                        transition: true,
                        'gyroscope': false,
                        'easing': 'cubic-bezier(.03,.98,.52,.99)'
                    });
                }
            }
        };

        document.body.appendChild(script);

        // Animation au scroll avec IntersectionObserver pour menu
        const animateItems = document.querySelectorAll('.home__main__menu__item--animate');

        if (animateItems.length === 0) {
            return () => {
                document.body.removeChild(script);
            };
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const effect = el.getAttribute('data-animate-effect') || 'fadeInUp';
                    const classPrefix = 'home__main__menu__item--';

                    const effectClass =
                        effect === 'fadeIn' ? classPrefix + 'fadeIn' :
                            effect === 'fadeInLeft' ? classPrefix + 'fadeInLeft' :
                                effect === 'fadeInRight' ? classPrefix + 'fadeInRight' :
                                    effect === 'fadeInDown' ? classPrefix + 'fadeInDown' :
                                        classPrefix + 'fadeInUp';

                    el.classList.add(effectClass, 'animated-fast');

                    // Animer les cartes avec délai
                    const cards = el.querySelectorAll('.home__main__menu__card--fade-in');
                    cards.forEach(function (card, i) {
                        setTimeout(function () {
                            card.classList.add('animated-fast');
                        }, i * 100);
                    });

                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -15% 0px' });

        animateItems.forEach(function (el) {
            observer.observe(el);
        });

        // Cleanup
        return () => {
            if (script.parentNode) {
                document.body.removeChild(script);
            }
            animateItems.forEach(function (el) {
                observer.unobserve(el);
            });
        };
    }, []);

    // Carousel functionality
    useEffect(() => {
        const carousel = document.querySelector('.home__main-carousel');
        if (!carousel) return;

        const track = carousel.querySelector('.home__main-carousel-track');
        const slides = Array.from(track.children);
        const prevBtn = carousel.querySelector('.home__main-carousel-nav-btn--prev');
        const nextBtn = carousel.querySelector('.home__main-carousel-nav-btn--next');
        const dotsContainer = carousel.querySelector('.home__main-carousel-dots');

        if (slides.length === 0) return;

        let currentIndex = 0;
        const slideCount = slides.length;
        let autoPlayInterval = null;

        // Vider le conteneur des dots avant de les créer
        dotsContainer.innerHTML = '';

        // Création des dots
        const dots = [];
        slides.forEach(function (slide, idx) {
            const dot = document.createElement('span');
            dot.className = 'home__main-carousel-dot';
            if (idx === 0) {
                dot.classList.add('home__main-carousel-dot--active');
            }
            dot.addEventListener('click', function () {
                moveToSlide(idx);
            });
            dotsContainer.appendChild(dot);
            dots.push(dot);
        });

        function updateSlidePosition() {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            slides.forEach(function (s) {
                s.classList.remove('home__main-carousel-slide--active');
            });
            slides[currentIndex].classList.add('home__main-carousel-slide--active');
            dots.forEach(function (d) {
                d.classList.remove('home__main-carousel-dot--active');
            });
            dots[currentIndex].classList.add('home__main-carousel-dot--active');
        }

        function moveToSlide(idx) {
            currentIndex = idx;
            updateSlidePosition();
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % slideCount;
            updateSlidePosition();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + slideCount) % slideCount;
            updateSlidePosition();
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }

        // Auto-play
        function startAutoPlay() {
            autoPlayInterval = setInterval(function () {
                currentIndex = (currentIndex + 1) % slideCount;
                updateSlidePosition();
            }, 5000);
        }

        function stopAutoPlay() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
                autoPlayInterval = null;
            }
        }

        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);

        // Initialiser la première slide
        slides[0].classList.add('home__main-carousel-slide--active');
        startAutoPlay();

        // Cleanup
        return () => {
            stopAutoPlay();
            // Nettoyer les dots
            dotsContainer.innerHTML = '';
            if (nextBtn) {
                nextBtn.removeEventListener('click', nextSlide);
            }
            if (prevBtn) {
                prevBtn.removeEventListener('click', prevSlide);
            }
            carousel.removeEventListener('mouseenter', stopAutoPlay);
            carousel.removeEventListener('mouseleave', startAutoPlay);
        };
    }, []);

    // Carousel de commentaires functionality
    useEffect(() => {
        const carousel = document.querySelector('.home__comments-carousel');
        if (!carousel) return;

        const track = carousel.querySelector('.home__comments-carousel-track');
        const slides = Array.from(track.children);
        const prevBtn = carousel.querySelector('.home__comments-carousel-nav-btn--prev');
        const nextBtn = carousel.querySelector('.home__comments-carousel-nav-btn--next');
        const dotsContainer = carousel.querySelector('.home__comments-carousel-dots');

        if (slides.length === 0) return;

        let currentIndex = 0;
        const slideCount = slides.length;
        let autoPlayInterval = null;

        // Vider le conteneur des dots avant de les créer
        dotsContainer.innerHTML = '';

        // Création des dots
        const dots = [];
        slides.forEach(function (slide, idx) {
            const dot = document.createElement('span');
            dot.className = 'home__comments-carousel-dot';
            if (idx === 0) {
                dot.classList.add('home__comments-carousel-dot--active');
            }
            dot.addEventListener('click', function () {
                moveToSlide(idx);
            });
            dotsContainer.appendChild(dot);
            dots.push(dot);
        });

        function updateSlidePosition() {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach(function (d) {
                d.classList.remove('home__comments-carousel-dot--active');
            });
            dots[currentIndex].classList.add('home__comments-carousel-dot--active');
        }

        function moveToSlide(idx) {
            currentIndex = idx;
            updateSlidePosition();
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % slideCount;
            updateSlidePosition();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + slideCount) % slideCount;
            updateSlidePosition();
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }

        // Auto-play
        function startAutoPlay() {
            autoPlayInterval = setInterval(function () {
                currentIndex = (currentIndex + 1) % slideCount;
                updateSlidePosition();
            }, 5000);
        }

        function stopAutoPlay() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
                autoPlayInterval = null;
            }
        }

        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);

        // Initialiser la première slide
        startAutoPlay();

        // Cleanup
        return () => {
            stopAutoPlay();
            // Nettoyer les dots
            dotsContainer.innerHTML = '';
            if (nextBtn) {
                nextBtn.removeEventListener('click', nextSlide);
            }
            if (prevBtn) {
                prevBtn.removeEventListener('click', prevSlide);
            }
            carousel.removeEventListener('mouseenter', stopAutoPlay);
            carousel.removeEventListener('mouseleave', startAutoPlay);
        };
    }, []);

    return (
        <div className="home">
            <header className="home__header">
                <video
                    autoPlay
                    muted
                    playsInline
                    ref={videoRef}
                    className="home__video"
                >
                    <source src={chocolat_noisette} type="video/mp4" />
                </video>

                <div ref={gifWrapperRef} className="home__gif-wrapper">
                    <img
                        src={table_chocolat_different}
                        alt="Table de chocolats"
                        className="home__gif"
                    />
                </div>

                <h1 ref={titleRef} className="home__title">
                    Découvrez l'univers du chocolat
                </h1>

                <span ref={btnRef} className="home__scroll-indicator">🔻</span>

            </header>
            <main className="home__main">


                <div className="blog-header">
                    <h2>Les recettes les plus vues</h2>
                    <p>Découvrez nos recettes chocolatées les plus populaires ! Ce sont celles que nos visiteurs
                        adorent le plus. Du fondant au chocolat à la mousse légère,
                        ces délices ont conquis le cœur des gourmands. Laissez-vous tenter et essayez-les chez vous
                        !</p>
                </div>



                <div className="blog-section">
                    <div className="blog-card blog-card--animate">
                        <a href="#" className="blog-card__bg blog-card__bg--pancake"></a>
                        <div className="blog-card__text">
                            <span className="blog-card__date">🍫 15 février 2025</span>
                            <h3 className="blog-card__title"><a href="#">Brownie fondant au chocolat</a></h3>
                            <p className="blog-card__description">
                                Laissez-vous séduire par notre dernier chef-d'œuvre chocolaté !
                                Moelleux à l'intérieur, croustillant à l'extérieur, ce brownie fondant est parfait pour toutes les
                                occasions.
                            </p>
                            <ul className="blog-card__rating">
                                <li className="blog-card__stars">
                                    <span className="star">★</span><span className="star">★</span><span className="star">★</span>
                                    <span className="star">★</span><span className="star">★</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="blog-card blog-card--animate">
                        <a href="#" className="blog-card__bg blog-card__bg--pile"></a>
                        <div className="blog-card__text">
                            <span className="blog-card__date">🍪 28 avril 2025</span>
                            <h3 className="blog-card__title"><a href="#">Cookies au chocolat fondant</a></h3>
                            <p className="blog-card__description">
                                Des cookies croustillants à l'extérieur et fondants à l'intérieur !
                                Faciles à préparer, ils sont parfaits pour une pause sucrée ou un goûter maison.
                                Un vrai bonheur pour les amoureux du chocolat.
                            </p>
                            <ul className="blog-card__rating">
                                <li className="blog-card__stars">
                                    <span className="star">★</span><span className="star">★</span><span className="star">★</span>
                                    <span className="star">★</span><span className="star">★</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="blog-card blog-card--animate">
                        <a href="#" className="blog-card__bg blog-card__bg--creme"></a>
                        <div className="blog-card__text">
                            <span className="blog-card__date">🍰 10 mars 2025</span>
                            <h3 className="blog-card__title"><a href="#">Mousse au chocolat onctueuse</a></h3>
                            <p className="blog-card__description">
                                Légère, fondante et pleine de saveur, cette mousse au chocolat est un vrai plaisir pour les
                                papilles.
                                Préparée en quelques minutes seulement, elle ravira petits et grands. Un dessert simple.
                            </p>
                            <ul className="blog-card__rating">
                                <li className="blog-card__stars">
                                    <span className="star">★</span><span className="star">★</span><span className="star">★</span>
                                    <span className="star">★</span><span className="star">★</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>



                <div className="home__main__testimony">
                    <div className="home__main__testimony__container">
                        <div className="home__main__testimony__image home__main__testimony__image--animate" data-animate-effect="fadeInLeft">
                            <img src={gateau_choco_fondant} alt="" />
                        </div>
                        <div className="home__main__testimony__content home__main__testimony__content--animate" data-animate-effect="fadeInRight">
                            <blockquote className="home__main__testimony__quote">
                                <p className="home__main__testimony__text">
                                    "Découvrez la douceur irrésistible de notre gâteau au chocolat fondant,
                                    une recette simple et gourmande qui ravira petits et grands."
                                </p>
                            </blockquote>
                        </div>
                    </div>
                </div>

                <div className="home__main__menu">
                    <div className="home__main__menu__container">
                        <div className="home__main__menu__item home__main__menu__item--animate">
                            <div className="home__main__menu__card home__main__menu__card--fade-in" data-tilt>
                                <div className="home__main__menu__card__img">
                                    <img src={pancake_fruits} alt="Brownie fondant au chocolat" />
                                </div>
                                <div className="home__main__menu__card__content">
                                    <h3>Brownie fondant au chocolat</h3>
                                    <span className="home__main__menu__card__price">Prêt en 30 min</span>
                                    <p>Un brownie au cœur fondant, croustillant sur les bords et riche en goût. Une recette simple et
                                        irrésistible pour les amoureux du chocolat.</p>
                                </div>
                            </div>
                        </div>

                        <div className="home__main__menu__item home__main__menu__item--animate home__main__menu__item--margin-top">
                            <div className="home__main__menu__card home__main__menu__card--fade-in" data-tilt>
                                <div className="home__main__menu__card__img">
                                    <img src={pile_pancake_fruits} alt="Mousse au chocolat légère" />
                                </div>
                                <div className="home__main__menu__card__content">
                                    <h3>Mousse au chocolat légère</h3>
                                    <span className="home__main__menu__card__price">Prêt en 20 min</span>
                                    <p>Une mousse aérienne et onctueuse qui fond en bouche. Parfaite pour terminer un repas sur une note
                                        douce et chocolatée.</p>
                                </div>
                            </div>
                        </div>

                        <div className="home__main__menu__item home__main__menu__item--animate">
                            <div className="home__main__menu__card home__main__menu__card--fade-in" data-tilt>
                                <div className="home__main__menu__card__img">
                                    <img src={dessert_creme_fruit} alt="Cookies au chocolat fondant" />
                                </div>
                                <div className="home__main__menu__card__content">
                                    <h3>Cookies au chocolat fondant</h3>
                                    <span className="home__main__menu__card__price">Prêt en 25 min</span>
                                    <p>Des cookies croustillants à l'extérieur et moelleux à l'intérieur. Faciles à faire, ils plaisent
                                        à tout le monde !</p>
                                </div>
                            </div>
                        </div>

                        <div className="home__main__menu__item home__main__menu__item--animate home__main__menu__item--margin-top">
                            <div className="home__main__menu__card home__main__menu__card--fade-in" data-tilt>
                                <div className="home__main__menu__card__img">
                                    <img src={tarte_framboise_plate} alt="Gâteau moelleux au chocolat belge" />
                                </div>
                                <div className="home__main__menu__card__content">
                                    <h3>Gâteau moelleux au chocolat belge</h3>
                                    <span className="home__main__menu__card__price">Prêt en 40 min</span>
                                    <p>Un gâteau fondant, riche et parfumé, inspiré du chocolat noir belge. Idéal pour un dessert
                                        gourmand ou un goûter en famille.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="home__main-carousel">
                    <div className="home__main-carousel-track">
                        <div className="home__main-carousel-slide" style={{ backgroundImage: `url(${chocolat_noir_belge})` }}>
                            <div className="home__main-carousel-overlay"></div>
                            <div className="home__main-carousel-text">
                                <h2>Chocolat <em>Noir</em> Belge</h2>
                                <p>Un chocolat noir intense et raffiné, préparé à la main avec les meilleures fèves de cacao de Belgique.</p>
                                <a href="#" className="home__main-carousel-btn">Lire la suite</a>
                            </div>
                        </div>
                        <div className="home__main-carousel-slide" style={{ backgroundImage: `url(${brownie_choco})` }}>
                            <div className="home__main-carousel-overlay"></div>
                            <div className="home__main-carousel-text">
                                <h2>Brownie <em>Fondant</em> au Chocolat</h2>
                                <p>Un brownie moelleux à l'intérieur et légèrement croustillant à l'extérieur.</p>
                                <a href="#" className="home__main-carousel-btn">Lire la suite</a>
                            </div>
                        </div>
                        <div className="home__main-carousel-slide" style={{ backgroundImage: `url(${mousse_chocolat})` }}>
                            <div className="home__main-carousel-overlay"></div>
                            <div className="home__main-carousel-text">
                                <h2>Mousse <em>au</em> Chocolat Onctueuse</h2>
                                <p>Une mousse légère et aérienne, facile à préparer et parfaite pour terminer un repas sur une note sucrée.</p>
                                <a href="#" className="home__main-carousel-btn">Lire la suite</a>
                            </div>
                        </div>
                    </div>
                    <button className="home__main-carousel-nav-btn home__main-carousel-nav-btn--prev" aria-label="Précédent">‹</button>
                    <button className="home__main-carousel-nav-btn home__main-carousel-nav-btn--next" aria-label="Suivant">›</button>
                    <div className="home__main-carousel-dots"></div>
                </div>

                {/* Carousel de commentaires */}
                <div className="home__comments-carousel">
                    <div className="home__comments-carousel-track">
                        {/* Slide 1 */}
                        <div className="home__comments-carousel-slide">
                            <div className="home__comments-carousel-card">
                                <div className="home__comments-carousel-card-header">
                                    <div className="home__comments-carousel-card-text">
                                        <span>15 Février 2024</span>
                                        <h4>Excellente expérience</h4>
                                    </div>
                                    <div className="home__comments-carousel-card-photo">👤</div>
                                </div>
                                <p>"Le chocolat était absolument délicieux ! La qualité et le goût sont exceptionnels."</p>
                                <div className="home__comments-carousel-card-author">— Marie Dubois</div>
                            </div>
                            <div className="home__comments-carousel-card">
                                <div className="home__comments-carousel-card-header">
                                    <div className="home__comments-carousel-card-text">
                                        <span>22 Mars 2024</span>
                                        <h4>Service impeccable</h4>
                                    </div>
                                    <div className="home__comments-carousel-card-photo">👤</div>
                                </div>
                                <p>"L'accueil était chaleureux et le personnel très professionnel."</p>
                                <div className="home__comments-carousel-card-author">— Pierre Martin</div>
                            </div>
                            <div className="home__comments-carousel-card">
                                <div className="home__comments-carousel-card-header">
                                    <div className="home__comments-carousel-card-text">
                                        <span>5 Avril 2024</span>
                                        <h4>Produits de qualité</h4>
                                    </div>
                                    <div className="home__comments-carousel-card-photo">👤</div>
                                </div>
                                <p>"Une découverte fantastique ! Les chocolats sont artisanaux et d'une qualité rare."</p>
                                <div className="home__comments-carousel-card-author">— Sophie Leroy</div>
                            </div>
                        </div>

                        {/* Slide 2 */}
                        <div className="home__comments-carousel-slide">
                            <div className="home__comments-carousel-card">
                                <div className="home__comments-carousel-card-header">
                                    <div className="home__comments-carousel-card-text">
                                        <span>18 Mai 2024</span>
                                        <h4>Cadeau parfait</h4>
                                    </div>
                                    <div className="home__comments-carousel-card-photo">👤</div>
                                </div>
                                <p>"J'ai offert une boîte de chocolats et ce fut un succès total !"</p>
                                <div className="home__comments-carousel-card-author">— Julie Bernard</div>
                            </div>
                            <div className="home__comments-carousel-card">
                                <div className="home__comments-carousel-card-header">
                                    <div className="home__comments-carousel-card-text">
                                        <span>30 Juin 2024</span>
                                        <h4>Tradition et modernité</h4>
                                    </div>
                                    <div className="home__comments-carousel-card-photo">👤</div>
                                </div>
                                <p>"Un parfait mélange entre savoir-faire traditionnel et innovation."</p>
                                <div className="home__comments-carousel-card-author">— Thomas Rousseau</div>
                            </div>
                            <div className="home__comments-carousel-card">
                                <div className="home__comments-carousel-card-header">
                                    <div className="home__comments-carousel-card-text">
                                        <span>12 Juillet 2024</span>
                                        <h4>Moment magique</h4>
                                    </div>
                                    <div className="home__comments-carousel-card-photo">👤</div>
                                </div>
                                <p>"Chaque bouchée est un voyage. L'attention aux détails et la passion se ressentent."</p>
                                <div className="home__comments-carousel-card-author">— Émilie Moreau</div>
                            </div>
                        </div>
                    </div>

                    <button className="home__comments-carousel-nav-btn home__comments-carousel-nav-btn--prev" aria-label="Précédent">‹</button>
                    <button className="home__comments-carousel-nav-btn home__comments-carousel-nav-btn--next" aria-label="Suivant">›</button>

                    <div className="home__comments-carousel-dots"></div>
                </div>
            </main>
        </div>

    );
}
