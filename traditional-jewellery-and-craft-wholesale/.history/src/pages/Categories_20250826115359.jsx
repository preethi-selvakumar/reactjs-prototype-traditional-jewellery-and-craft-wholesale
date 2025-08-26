// src/pages/Categories.js

import React from 'react';
import Navbar from '../components/Navbar';
import FilterSidebar from '../components/FilterSidebar';
import Footer from '../components/Footer';
import CategoryProductGrid from '../components/CategoryProductGrid'; // Import the new component

const Categories = () => {
    return (
        <div>
            <Navbar />
            <div className="categories-main-content">
                <FilterSidebar />
                {/* A new div to hold the main content */}
                <div className="categories-content-container"> 
                    <CategoryProductGrid />
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Categories;