import React from 'react';
import { Link } from 'react-router-dom';
import { manakRatnaProducts } from '../data/manakratnaproducts'; // Importing the product data

const ManekRatna = () => {
    // The product data is now imported from the 'manakratnaproducts.js' file,
    // so this local 'products' array is no longer needed.
    // The previous import statements for images are now also handled within that data file.

    return (
        <div className="new-arrivals-container">
            <h1 className="manek-ratna-title">MANEK RATNA ARTIFICIAL JEWELLERY</h1>
            <div className="dj-divider">
                <span className="dj-line left"></span>
                <span className="dj-dot"></span>
                <span className="dj-line right"></span>
            </div>
            <div className="new-arrivals-product-grid">
                {manakRatnaProducts.map((product) => (
                    <Link to={product.path} key={product.id} className="new-arrivals-product-card-link">
                        <div className="new-arrivals-product-card">
                            <div className="new-arrivals-product-image-wrapper">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="new-arrivals-product-image"
                                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x400/CCCCCC/000?text=No+Image'; }}
                                />
                            </div>
                            <p className="new-arrivals-product-name">
                                {product.name}
                            </p>

                            <button className="manek-ratna-login-btn">
                                Login to see price
                            </button>

                            <div className="new-arrivals-product-buttons">
                                <button
                                    className="new-arrivals-add-to-cart-btn"
                                    onClick={(e) => e.preventDefault()} 
                                >
                                    add to cart
                                </button>
                                <button
                                    className="new-arrivals-bulk-order-btn"
                                    onClick={(e) => e.preventDefault()} 
                                >
                                    bulk order
                                </button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ManekRatna;