// Navbar.jsx

import React, { useState } from 'react';
import { FaSearch, FaBars } from 'react-icons/fa';
// useNavigate-ஐ import செய்கிறோம், ஏனெனில் இது பக்கங்களை மாற்றும்
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

import logo from '../assets/images/main-logo.png';
import profileImg from '../assets/images/profile-icon.png';
import cartImg from '../assets/images/cart-icon.png';

const Navbar = () => {
    const { isMenuOpen, toggleMenu, getCartCount, isLoggedIn } = useAppContext();
    const navigate = useNavigate(); // useNavigate-ஐ பயன்படுத்துகிறோம்
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
    };

    const cartCount = getCartCount();

    // புதிய செயல்பாடு: இதுதான் ஒவ்வொரு லிங்கையும் கட்டுப்படுத்துகிறது.
    const handleNavigation = (path) => {
        if (!isLoggedIn) {
            alert('Please login or sign up to continue.');
        } else {
            navigate(path);
        }
    };

    // Profile Link-க்கு மட்டும் தனி லாஜிக்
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
                        {/* Homepage லிங்கிற்கு மட்டும் விதிவிலக்கு */}
                        <li><Link to="/">home</Link></li>
                        
                        {/* மற்ற அனைத்து லிங்குகளுக்கும் handleNavigation-ஐ பயன்படுத்துகிறோம் */}
                        <li onClick={() => handleNavigation("/new-arrivals")}>new arrivals</li>
                        <li onClick={() => handleNavigation("/categories")}>categories</li>
                        <li onClick={() => handleNavigation("/bridal")}>bridal</li>
                        <li onClick={() => handleNavigation("/craft")}>craft</li>
                        <li onClick={() => handleNavigation("/contact")}>contact</li>

                        {/* Mobile Links - இங்கேயும் handleNavigation-ஐ பயன்படுத்துகிறோம் */}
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
                            {/* Cart icon-ஐயும் கட்டுப்படுத்துகிறோம் */}
                            <div onClick={() => handleNavigation("/cart")} className="cart-icon-container">
                                <img src={cartImg} alt="Cart" className="icon" />
                                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Desktop Search bar */}
                <div className="search-bar desktop-only">
                    <input type="text" placeholder="Search" />
                    <FaSearch className="search-icon" />
                </div>

                {/* Desktop Icons */}
                <div className="navbar-right desktop-only">
                    <div onClick={toggleSearch} className="search-toggle-icon">
                        <FaSearch className="icon" />
                    </div>
                    {isSearchOpen && (
                        <div className="search-input-field">
                            <input type="text" placeholder="Search..." />
                        </div>
                    )}
                    {/* Profile Link மட்டும் Link-ஐப் பயன்படுத்துகிறது */}
                    <Link to={profileLink}>
                        <img src={profileImg} alt="Profile" className="icon" />
                    </Link>
                    {/* Cart icon-ஐயும் கட்டுப்படுத்துகிறோம் */}
                    <div onClick={() => handleNavigation("/cart")} className="cart-icon-container">
                        <img src={cartImg} alt="Cart" className="icon" />
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;