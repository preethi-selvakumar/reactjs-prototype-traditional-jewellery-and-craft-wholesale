// src/pages/Categories.js

import React from 'react';
import Navbar from '../components/Navbar';
import FilterSidebar from '../components/FilterSidebar';
import Footer from '../components/Footer';



const Categories = () => {
    return (
        <div>
            <Navbar />
            <div className="categories-main-content">
                {/* FilterSidebar is always displayed */}
                <FilterSidebar />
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