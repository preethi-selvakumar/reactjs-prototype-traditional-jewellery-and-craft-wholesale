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
                        
            </div>
            {/* Footer is always displayed */}
            <Footer />
        </div>
    );
};

export default Categories;