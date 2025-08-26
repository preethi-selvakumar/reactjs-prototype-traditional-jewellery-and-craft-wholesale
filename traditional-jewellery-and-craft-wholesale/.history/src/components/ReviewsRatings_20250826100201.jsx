// src/components/ReviewsRatings.js

import React from 'react';
import { FaStar } from 'react-icons/fa';

// Import your images here. Replace the paths with your actual file locations.
import shivaKarthikAvatar from '../assets/images/shiva_karthik.png';
import thanishqAvatar from '../assets/images/thanishq_enterprises.png';
import adityaAvatar from '../assets/images/aditya_lad.png';
import babanAvatar from '../assets/images/baban_choudhary.png';

const ReviewsRatings = () => {
    // Dummy data for reviews and ratings
    const userReviews = [
        {
            name: 'Shiva Karthik',
            reviewsCount: 4,
            rating: 4, // 4 full stars
            avatar: shivaKarthikAvatar, // Add the imported image here
        },
        {
            name: 'THANISHQ ENTERPRISES',
            reviewsCount: 3,
            followers: 52,
            rating: 3.5, // 3 full, 1 half star
            avatar: thanishqAvatar, // Add the imported image here
        },
        {
            name: 'Aditya Lad',
            reviewsCount: 23,
            rating: 4.5, // 4 full, 1 half star
            avatar: adityaAvatar, // Add the imported image here
        },
        {
            name: 'BABAN CHOUDHARY',
            reviewsCount: 4,
            rating: 3, // 3 full stars
            avatar: babanAvatar, // Add the imported image here
        },
    ];

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (rating >= i) {
                stars.push(<FaStar key={i} className="rr-star-icon full" />);
            } else if (rating >= i - 0.5) {
                // For half stars, React Icons typically doesn't have a half-star directly
                // We'll treat it as a full star for simplicity in this design,
                // or you'd need a different icon library/custom SVG for true half-stars.
                stars.push(<FaStar key={i} className="rr-star-icon half" />);
            } else {
                stars.push(<FaStar key={i} className="rr-star-icon empty" />);
            }
        }
        return stars;
    };


    return (
        <div className="rr-container">
            <h2 className="rr-heading">Reviews & Ratings - Sample Jewellery</h2>

            <div className="rr-summary">
                <div className="rr-overall-rating">4.0</div>
                <div className="rr-rating-text">
                    <p className="rr-rating-count">31 Ratings</p>
                    <p className="rr-trusted-info">100% Authenticated & Trusted ratings from Justdial users</p>
                </div>
            </div>

            <h3 className="rr-subheading">Recent Rating Trend</h3>
            <div className="rr-rating-trend">
                <span className="rr-trend-pill">2 <FaStar className="rr-trend-star" /></span>
                <span className="rr-trend-pill">3 <FaStar className="rr-trend-star" /></span>
                <span className="rr-trend-pill">2.5 <FaStar className="rr-trend-star" /></span>
                <span className="rr-trend-pill">4 <FaStar className="rr-trend-star" /></span>
                <span className="rr-trend-pill">1 <FaStar className="rr-trend-star" /></span>
                <span className="rr-trend-pill">5 <FaStar className="rr-trend-star" /></span>
                <span className="rr-trend-pill">4.5 <FaStar className="rr-trend-star" /></span>
            </div>

            <h3 className="rr-subheading">User Reviews</h3>
            <div className="rr-user-reviews-list">
                {userReviews.map((review, index) => (
                    <div key={index} className="rr-user-review-item">
                        <div className="rr-avatar">
                            {/* Use the imported image here inside an img tag */}
                            <img src={review.avatar} alt={`${review.name}'s avatar`} className="rr-avatar-image" />
                        </div>
                        <div className="rr-review-content">
                            <p className="rr-reviewer-name">{review.name}</p>
                            <p className="rr-reviewer-stats">
                                {review.reviewsCount} reviews{review.followers ? `, ${review.followers} followers` : ''}
                            </p>
                            <div className="rr-reviewer-stars">
                                {renderStars(review.rating)}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReviewsRatings;