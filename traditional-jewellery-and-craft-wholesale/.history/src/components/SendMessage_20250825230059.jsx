// src/components/SendMessage.js

import React, { useState } from 'react';

// You would replace this with your actual image import
import messageIllustration from '../assets/images/message_illustration.png';

const SendMessage = () => {
    const [quantity, setQuantity] = useState('');
    const [message, setMessage] = useState('');

    const handleSendMessage = (e) => {
        e.preventDefault();
        // Basic validation
        if (quantity === '' || message.trim() === '') {
            alert('Please enter a quantity and your message before sending.');
            return;
        }
        alert(`Your message for ${quantity} piece(s) with the content: "${message}" has been sent to the supplier. We will get back to you shortly.`);
        // You would typically send this data to a backend here.
        setQuantity('');
        setMessage('');
    };

    return (
        <div className="sm-container">
            <h2 className="sm-heading">Send your message to this supplier</h2>
            <div className="sm-content-wrapper">
                <div className="sm-form-section">
                    <form onSubmit={handleSendMessage}>
                        <div className="sm-input-group">
                            <label htmlFor="quantity" className="sm-label">To : sample jewellery</label>
                            <label htmlFor="quantity" className="sm-label">Quantity :</label>
                            <div className="sm-quantity-controls">
                                <input
                                    type="number"
                                    id="quantity"
                                    className="sm-quantity-input"
                                    min="1"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    placeholder="10"
                                />
                                <select className="sm-unit-select">
                                    <option>Piece</option>
                                    <option>Kg</option>
                                    <option>Gram</option>
                                </select>
                            </div>
                        </div>

                        {/* Updated structure for message and note box */}
                        <div className="sm-message-container">
                            <div className="sm-input-group">
                                <label htmlFor="message" className="sm-label">Message :</label>
                                <textarea
                                    id="message"
                                    className="sm-message-textarea"
                                    rows="5"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Type product details like colour"
                                    maxLength="200"
                                ></textarea>
                            </div>
                            <div className="sm-message-note">
                                <p>Note:</p>
                                <ul>
                                    <li>For better quotations, include:</li>
                                    <li>A self introduction</li>
                                    <li>Special requests, if any</li>
                                </ul>
                            </div>
                        </div>
                        {/* End of updated structure */}
                        
                        <p className="sm-char-count">Your message must be between 1-200 characters</p>
                        <button type="submit" className="sm-send-button">
                            Send your message
                        </button>
                    </form>
                </div>
                <div className="sm-image-section">
                    <img src={messageIllustration} alt="Sending Message" className="sm-illustration-image" />
                </div>
            </div>
        </div>
    );
};

export default SendMessage;