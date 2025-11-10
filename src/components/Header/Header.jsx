import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import logoCokoladaGold from './images/logoCokoladaGold.png';
import './Header.css';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleToggle = () => setMenuOpen(!menuOpen);
    const closeMenu = () => setMenuOpen(false);
    const closeDropdown = () => setDropdownOpen(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`} role="navigation">
            <div className="nav__top">
                <div className="nav__container">
                    <div className="nav__row">
                        {!scrolled && (
                            <NavLink to="/" className="nav__logo-link">
                                <img src={logoCokoladaGold} alt="Tasty Logo" className="nav__logo" />
                            </NavLink>
                        )}

                        <button className={`nav__toggle ${menuOpen ? 'nav__toggle--active' : ''}`} onClick={handleToggle}>
                            {menuOpen ? '✖' : '☰'}
                        </button>

                        <div className={`nav__menu ${menuOpen ? 'nav__menu--open' : ''}`}>
                            <ul className="nav__list">
                                <li className="nav__item">
                                    <NavLink to="/" onClick={closeMenu} className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}>
                                        Home
                                    </NavLink>
                                </li>
                                <li
                                    className={`nav__item nav__item--dropdown ${dropdownOpen ? 'nav__item--dropdown-open' : ''}`}
                                    onMouseEnter={() => setDropdownOpen(true)}
                                    onMouseLeave={() => setDropdownOpen(false)}
                                >
                                    <a
                                        href="#"
                                        className="nav__link"
                                        onClick={(e) => e.preventDefault()}
                                        aria-haspopup="true"
                                        aria-expanded={dropdownOpen}
                                    >
                                        Recettes
                                    </a>
                                    <ul className={`nav__dropdown ${dropdownOpen ? 'nav__dropdown--open' : ''}`}>
                                        {Array.from({ length: 10 }, (_, i) => (
                                            <li key={i + 1} className="nav__dropdown-item">
                                                <NavLink
                                                    to={`/recette${i + 1}`}
                                                    onClick={() => {
                                                        closeMenu();
                                                        closeDropdown();
                                                    }}
                                                    className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}
                                                >
                                                    Recette #{i + 1}
                                                </NavLink>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                                <li className="nav__item">
                                    <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}>
                                        About
                                    </NavLink>
                                </li>
                                <li className="nav__item">
                                    <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}>
                                        Contact
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}