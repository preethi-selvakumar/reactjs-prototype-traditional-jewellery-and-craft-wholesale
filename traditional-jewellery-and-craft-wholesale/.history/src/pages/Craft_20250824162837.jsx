// pages/Craft.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { craftProducts } from '../data/craftProducts';
import { useAppContext } from '../context/AppContext';

const Craft = () => {
    // Access the addToCart function from the context
    const { addToCart } = useAppContext();

    const handleAddToCart = (product) => {
        // Show an alert with the product name
        alert(`${product.name} added to the cart!`);
        // Then, add the product to the cart
        addToCart(product);
    };

    return (
        <>
            <Navbar />
            {/* The 'bride-' prefixed class names are used here because the same styling from the bridal page needs to be applied to this craft page for consistency. */}
            <div className="bride-items-page-container">
                <h2 className="bride-page-heading">Craft Items</h2>
                <div className="bride-products-grid">
                    {craftProducts.map((product) => (
                        <div key={product.id} className="bride-product-card">
                            <Link to={`/product/${product.id}`} className="bride-product-link">
                                <img src={product.image} alt={product.name} className="bride-product-image" />
                                <h3 className="bride-product-name">{product.name}</h3>
                                <div className="bride-product-prices">
                                    <p className="bride-price">{product.price}</p>
                                    <p className="bride-price-old">{product.priceOld}</p>
                                </div>
                            </Link>

                            {/* Change Link to a button and add the onClick handler */}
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
            <Footer />
        </>
    );
};

export default Craft;