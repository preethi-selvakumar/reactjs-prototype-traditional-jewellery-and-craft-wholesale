// Navbar.jsx

import React, { useState } from 'react';
import { FaSearch, FaBars } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

import logo from '../assets/images/main-logo.png';
import profileImg from '../assets/images/profile-icon.png';
import cartImg from '../assets/images/cart-icon.png';

const Navbar = () => {
    const { isMenuOpen, toggleMenu, getCartCount, isLoggedIn } = useAppContext();
    const navigate = useNavigate();
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
    };

    const cartCount = getCartCount();

    const handleNavigation = (path) => {
        if (!isLoggedIn) {
            alert('Please login or sign up to continue.');
        } else {
            navigate(path);
        }
    };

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
                        
                        {/* Adding a className to the li elements to preserve styling */}
                        <li className="nav-link-item" onClick={() => handleNavigation("/new-arrivals")}>new arrivals</li>
                        <li className="nav-link-item" onClick={() => handleNavigation("/categories")}>categories</li>
                        <li className="nav-link-item" onClick={() => handleNavigation("/bridal")}>bridal</li>
                        <li className="nav-link-item" onClick={() => handleNavigation("/craft")}>craft</li>
                        <li className="nav-link-item" onClick={() => handleNavigation("/contact")}>contact</li>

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
                            <div className="cart-icon-container" onClick={() => handleNavigation("/cart")}>
                                <img src={cartImg} alt="Cart" className="icon" />
                                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                            </div>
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
                    <div className="cart-icon-container" onClick={() => handleNavigation("/cart")}>
                        <img src={cartImg} alt="Cart" className="icon" />
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;