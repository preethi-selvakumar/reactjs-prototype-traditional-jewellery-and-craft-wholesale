import React from 'react';
import { Link } from 'react-router-dom';
import './ProductDetailsCard.css';

const ProductDetailsCard = ({ product }) => {
    if (!product) {
        return <div className="p-details-card-container">Product not found.</div>;
    }

    const handleRequestForDetails = (e) => {
        e.preventDefault();
        alert('Your request for details has been submitted!');
    };

    return (
        <div className="p-details-card-container">
            <div className="p-details-left-section">
                <img
                    src={product.image}
                    alt={product.name}
                    className="p-details-main-image"
                />
            </div>
            <div className="p-details-right-section">
                <h1 className="p-details-title">Bridal jewellery</h1>
                
                <div className="p-details-actions">
                    <div className="p-details-quantity-box">
                        <span className="p-details-quantity-label">Quantity</span>
                        <input type="number" min="1" defaultValue="1" className="p-details-quantity-input" />
                    </div>
                    <a href="#" className="p-details-ask-price">Ask for Price</a>
                </div>

                <p className="p-details-know-more">
                    Want to know more about the item?<br />
                    Tell us about the details you need.
                </p>
                
                <div className="p-details-options">
                    <button className="p-details-option-btn">photos</button>
                    <button className="p-details-option-btn">Videos</button>
                    <button className="p-details-option-btn">Price</button>
                    <button className="p-details-option-btn">Specifications</button>
                </div>
                
                <div className="p-details-buttons">
                    <button
                        className="p-details-request-btn"
                        onClick={handleRequestForDetails}
                    >
                        request for details
                    </button>
                    <Link to="/paynow" className="p-details-pay-now-btn">
                        Pay Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsCard;