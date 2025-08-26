import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAppContext } from '../context/AppContext';
import { FaPlus, FaMinus } from 'react-icons/fa'; // FaPlus மற்றும் FaMinus ஐகான்களை இம்போர்ட் செய்கிறோம்

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, clearCart } = useAppContext();
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((total, item) => {
        const price = parseFloat(item.price.replace('₹', '').trim());
        return total + (price * item.quantity);
    }, 0);

    const handleQuantityChange = (item, change) => {
        const newQuantity = item.quantity + change;
        if (newQuantity >= 1) {
            updateQuantity(item.id, newQuantity);
        }
    };

    const handleRemove = (item) => {
        const confirmRemove = window.confirm(`Are you sure you want to remove ${item.name} from the cart?`);
        if (confirmRemove) {
            removeFromCart(item.id);
        }
    };

    const handleRemoveAll = () => {
        const confirmClear = window.confirm("Are you sure you want to remove all items from the cart?");
        if (confirmClear) {
            clearCart();
        }
    };

    return (
        <>
            <Navbar />
            <div className="cart-page-container">
                {cartItems.length === 0 ? (
                    <div className="empty-cart-message">
                        Your cart is empty. <Link to="/" className="cart-link">Go shopping!</Link>
                    </div>
                ) : (
                    <div className="cart-content-wrapper">
                        <div className="cart-header">
                            <h3 className="cart-header-title">Shopping Cart</h3>
                            <span className="cart-header-remove-all" onClick={handleRemoveAll}>Remove All</span>
                        </div>
                        <div className="cart-line-divider"></div>

                        <div className="cart-items-list">
                            {cartItems.map((item) => (
                                <div className="cart-item-card" key={item.id}>
                                    <div className="cart-item-image-wrapper">
                                        <img src={item.image} alt={item.name} className="cart-item-image" />
                                    </div>

                                    <div className="cart-item-details-center">
                                        <h4 className="cart-item-name">{item.name}</h4>
                                        <div className="cart-item-quantity-controls">
                                            {/* FaPlus ஐகானை இங்கு பயன்படுத்தியுள்ளோம் */}
                                            <button className="quantity-btn" onClick={() => handleQuantityChange(item, 1)}>
                                                <FaPlus />
                                            </button>
                                            <span className="quantity-display">{item.quantity}</span>
                                            {/* FaMinus ஐகானை இங்கு பயன்படுத்தியுள்ளோம் */}
                                            <button className="quantity-btn" onClick={() => handleQuantityChange(item, -1)} disabled={item.quantity <= 1}>
                                                <FaMinus />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="cart-item-details-right">
                                        <p className="cart-item-total-price">Rs.{parseFloat(item.price.replace('₹', '').trim()) * item.quantity}</p>
                                        <p className="cart-item-remove-text" onClick={() => handleRemove(item)}>Remove</p>
                                        <button className="buy-now-btn" onClick={() => navigate('/payment')}>Buy Now</button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-line-divider"></div>

                        <div className="cart-summary-section">
                            <div className="cart-summary-row">
                                <h4 className="cart-summary-title">Sub-Total:</h4>
                                <p className="cart-summary-price">Rs.{subtotal}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </>
    );
};

export default Cart;