import React, { useState } from 'react';
import { FaSearch, FaBars } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

import logo from '../assets/images/main-logo.png';
import profileImg from '../assets/images/profile-icon.png';
import cartImg from '../assets/images/cart-icon.png';

const Navbar = () => {
    const { isMenuOpen, toggleMenu, getCartCount, isLoggedIn } = useAppContext();
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
    };

    const cartCount = getCartCount();

    // The profile link now correctly goes to /signup if the user is not logged in.
    const profileLink = isLoggedIn ? "/profile" : "/signup";

    return (
        <>
            <div className="announcement-bar">
                Unlock joy with extra discount on eGift card <span className="underline-text">shop now</span>
            </div>

            <nav className="navbar">
                <div className="navbar-left">
                    <img src={logo} alt="Jewelry Logo" className="logo" />

                    <div className="hamburger-menu" onClick={toggleMenu}>
                        <FaBars />
                    </div>

                    <ul className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
                        <li><Link to="/">home</Link></li>
                        <li><Link to="/new-arrivals">new arrivals</Link></li>
                        <li><Link to="/categories">categories</Link></li>
                        <li><Link to="/bridal">bridal</Link></li>
                        <li><Link to="/craft">craft</Link></li>
                        <li><Link to="/contact">contact</Link></li>
                        <li className="mobile-search">
                            <div className="search-bar">
                                <input type="text" placeholder="Search" />
                                <FaSearch className="search-icon" />
                            </div>
                        </li>
                        <li className="mobile-icons">
                            <Link to={profileLink}>
                                <img src={profileImg} alt="Profile" className="icon" />
                            </Link>
                            <Link to="/cart" className="cart-icon-container">
                                <img src={cartImg} alt="Cart" className="icon" />
                                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="search-bar desktop-only">
                    <input type="text" placeholder="Search" />
                    <FaSearch className="search-icon" />
                </div>

                <div className="navbar-right desktop-only">
                    <div onClick={toggleSearch} className="search-toggle-icon">
                        <FaSearch className="icon" />
                    </div>
                    {isSearchOpen && (
                        <div className="search-input-field">
                            <input type="text" placeholder="Search..." />
                        </div>
                    )}
                    <Link to={profileLink}>
                        <img src={profileImg} alt="Profile" className="icon" />
                    </Link>
                    <Link to="/cart" className="cart-icon-container">
                        <img src={cartImg} alt="Cart" className="icon" />
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </Link>
                </div>
            </nav>
        </>
    );
};

export default Navbar;