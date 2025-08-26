// src/components/CategoryProductGrid.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

// Import the categoryProducts data from your data folder
import { categoryProducts } from '../data/categoryProducts';

const CategoryProductGrid = () => {
    const { addToCart } = useAppContext();

    const handleAddToCart = (product) => {
        alert(`${product.name} added to the cart!`);
        addToCart(product);
    };

    return (
        <div className="category-products-container">
            <div className="category-header">
                <h2 className="category-heading">Categories</h2>
                <div className="sort-by-container">
                    <span>Sort by:</span>
                    <select name="sort" id="sort-select">
                        <option value="default">Default</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            <div className="category-products-grid">
                {categoryProducts.map((product) => (
                    <div key={product.id} className="bride-product-card">
                        <Link to={`/product/${product.id}`} className="bride-product-link">
                            <img src={product.image} alt={product.name} className="bride-product-image" />
                            <h3 className="bride-product-name">{product.name}</h3>
                            <div className="bride-product-prices">
                                <p className="bride-price">{product.price}</p>
                                <p className="bride-price-old">{product.priceOld}</p>
                            </div>
                        </Link>
                        <button
                            className="add-to-cart-btn"
                            onClick={() => handleAddToCart(product)}
                        >
                            add to cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoryProductGrid;