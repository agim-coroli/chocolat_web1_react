import { Link } from 'react-router-dom';
import chocoDeluxe from './images/chocolat_deluxe.png';
import './Footer.css';

export default function Footer() {
    return (
        <footer id="footer">
            <img src={chocoDeluxe} alt="Logo Chocolat Deluxe" className="footer__logo" />
            <div className="footer__container">
                <div className="footer__row">
                    <div className="footer__section footer__section--about">
                        <h4 className="footer__title">Tasty</h4>
                        <p className="footer__description">
                            Facilis ipsum reprehenderit nemo molestias. Aut cum mollitia reprehenderit. Eos cumque dicta
                            adipisci architecto culpa amet.
                        </p>
                    </div>

                    <div className="footer__section footer__section--links">
                        <h4 className="footer__title">Links</h4>
                        <ul className="footer__list">
                            <li className="footer__item"><Link to="/" className="footer__link">Home</Link></li>
                            <li className="footer__item"><Link to="/about" className="footer__link">About</Link></li>
                            <li className="footer__item"><a href="#" className="footer__link">Menu</a></li>
                            <li className="footer__item"><a href="#" className="footer__link">Gallery</a></li>
                        </ul>
                    </div>

                    <div className="footer__section footer__section--categories">
                        <h4 className="footer__title">Categories</h4>
                        <ul className="footer__list">
                            <li className="footer__item"><a href="#" className="footer__link">Landing Page</a></li>
                            <li className="footer__item"><a href="#" className="footer__link">Real Estate</a></li>
                            <li className="footer__item"><a href="#" className="footer__link">Personal</a></li>
                            <li className="footer__item"><a href="#" className="footer__link">Business</a></li>
                            <li className="footer__item"><a href="#" className="footer__link">e-Commerce</a></li>
                        </ul>
                    </div>

                    <div className="footer__section footer__section--contact">
                        <h4 className="footer__title">Contact Information</h4>
                        <ul className="footer__list">
                            <li className="footer__item">198 West 21th Street, <br /> Suite 721 New York NY 10016</li>
                            <li className="footer__item"><a href="tel://1234567920" className="footer__link">+ 1235 2355 98</a></li>
                            <li className="footer__item"><a href="mailto:info@yoursite.com" className="footer__link">info@yoursite.com</a></li>
                            <li className="footer__item"><a href="https://freehtml5.co" className="footer__link">freehtml5.co</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer__copyright">
                    <p className="footer__text">&copy; 2025 Agim, Soulaiman, Omer, Massine, Vahag, Nordine. Tous droits réservés.</p>
                </div>
            </div>
        </footer>
    );
}
