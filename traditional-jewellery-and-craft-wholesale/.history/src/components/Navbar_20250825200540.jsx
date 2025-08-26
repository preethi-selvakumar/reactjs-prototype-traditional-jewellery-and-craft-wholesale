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

    // This function handles navigation for all links except the profile icon
    const handleNavigation = (path) => {
        if (!isLoggedIn) {
            alert('Please login or sign up to continue.');
        } else {
            navigate(path);
        }
    };

    // This function handles the special case for the profile icon
    const handleProfileClick = () => {
        if (!isLoggedIn) {
            // If not logged in, navigate to the signup page
            navigate('/signup');
        }
        // If logged in, do nothing.
    };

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
                            {/* Adding conditional class for styling */}
                            <div className={`nav-link-item ${!isLoggedIn ? 'profile-clickable' : ''}`} onClick={handleProfileClick}>
                                <img src={profileImg} alt="Profile" className="icon" />
                            </div>
                            <div className="cart-icon-container" onClick={() => handleNavigation("/cart")}>
                                <img src={cartImg} alt="Cart" className="icon" />
                                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                            </div>
                        </li>
                    </ul>
                </div>

                {/* <div className="search-bar desktop-only">
                    <input type="text" placeholder="Search" />
                    <FaSearch className="search-icon" />
                </div> */}

                <div className="navbar-right desktop-only">
                    <div onClick={toggleSearch} className="search-toggle-icon">
                        <FaSearch className="icon" />
                    </div>
                    {isSearchOpen && (
                        <div className="search-input-field">
                            <input type="text" placeholder="Search..." />
                        </div>
                    )}
                    {/* The .profile-clickable class is used to change the mouse cursor to a pointer when a user hovers over the profile icon, indicating that it is a clickable link for non-logged-in users.*/}
                    <div className={`nav-link-item ${!isLoggedIn ? 'profile-clickable' : ''}`} onClick={handleProfileClick}>
                        <img src={profileImg} alt="Profile" className="icon" />
                    </div>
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