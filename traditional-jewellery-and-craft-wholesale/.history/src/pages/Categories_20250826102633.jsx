// src/pages/Categories.js

import React from 'react';
import Navbar from '../components/Navbar';
import FilterSidebar from '../components/FilterSidebar';
// Placeholder components for jewelry products - replace with your actual components
import ProductGridSection from '../components/ProductGridSection';
import FeaturedProductsSection from '../components/FeaturedProductsSection';
import Footer from '../components/Footer';

// Import useAppContext
import { useAppContext } from '../context/AppContext';

// Import usePreventClick custom hook (assuming it exists in your hooks folder)
import { usePreventClick } from '../hooks/usePreventClick'; // Adjust path if necessary

const Categories = () => {
    // Get isLoggedIn using useAppContext.
    const { isLoggedIn } = useAppContext();

    // Call the usePreventClick custom hook.
    // This hook is assumed to be defined in '../hooks/usePreventClick'
    usePreventClick();

    return (
        <div className="categories-page-wrapper">
            {/* Navbar is always displayed */}
            <Navbar />
            <div className="categories-main-content">
                {/* FilterSidebar is always displayed */}
                <FilterSidebar />
                <div className="categories-product-display-area">
                    {/* Conditionally render content based on isLoggedIn status */}
                    {isLoggedIn ? (
                        // If logged in, display the product sections
                        <>
                            <FeaturedProductsSection />
                            <ProductGridSection />
                        </>
                    ) : (
                        // If not logged in, display a message prompting the user to log in
                        <div className="categories-login-prompt">
                            <h2>Login to Explore Our Exclusive Jewellery Collection!</h2>
                            <p>Sign in or create an account to view all our products, apply filters, and discover special offers.</p>
                        </div>
                    )}
                </div>
            </div>
            {/* Footer is always displayed */}
            <Footer />
        </div>
    );
};

export default Categories;