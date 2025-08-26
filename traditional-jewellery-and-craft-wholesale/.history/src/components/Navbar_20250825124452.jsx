// Navbar.jsx

import React, { useState } from 'react';
import { FaSearch, FaBars } from 'react-icons/fa';
// useNavigate இனி Navbar-ல் தேவையில்லை, Link component நேரடியாகவே path-க்கு செல்லும்
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

import logo from '../assets/images/main-logo.png';
import profileImg from '../assets/images/profile-icon.png';
import cartImg from '../assets/images/cart-icon.png';

const Navbar = () => {
    // Get isLoggedIn state from context
    const { isMenuOpen, toggleMenu, getCartCount, isLoggedIn } = useAppContext();
    // useNavigate இனி தேவையில்லை
    // const navigate = useNavigate();
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
    };

    const cartCount = getCartCount();

    // Determine the profile link based on login status
    // லாகின் செய்யாத நிலையில் /signup-க்கும், லாகின் செய்திருந்தால் /profile-க்கும் செல்லும்.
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
                        {/* Desktop Links */}
                        <li><Link to="/">home</Link></li>
                        <li><Link to="/new-arrivals">new arrivals</Link></li>
                        <li><Link to="/categories">categories</Link></li>
                        <li><Link to="/bridal">bridal</Link></li>
                        <li><Link to="/craft">craft</Link></li>
                        <li><Link to="/contact">contact</Link></li>

                        {/* Mobile Links - Add search bar and icons here */}
                        <li className="mobile-search">
                            <div className="search-bar">
                                <input type="text" placeholder="Search" />
                                <FaSearch className="search-icon" />
                            </div>
                        </li>
                        <li className="mobile-icons">
                            {/* Profile Icon: நேரடியாக Link component மூலம் பாதை மாறும், alert வராது */}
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

                {/* Desktop Search bar */}
                <div className="search-bar desktop-only">
                    <input type="text" placeholder="Search" />
                    <FaSearch className="search-icon" />
                </div>

                {/* Desktop Icons */}
                <div className="navbar-right desktop-only">
                    {/* search icon click-ஐ handling */}
                    <div onClick={toggleSearch} className="search-toggle-icon">
                        <FaSearch className="icon" />
                    </div>
                    {/* search field conditionally render */}
                    {isSearchOpen && (
                        <div className="search-input-field">
                            <input type="text" placeholder="Search..." />
                        </div>
                    )}
                    {/* Profile Icon: நேரடியாக Link component மூலம் பாதை மாறும், alert வராது */}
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