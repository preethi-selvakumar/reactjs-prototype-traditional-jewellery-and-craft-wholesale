import React from 'react';
import { Link } from 'react-router-dom';

import necklaceImg from '../assets/images/nechlace.jpg';
import craftImg from '../assets/images/craft.jpg';
import fingerRingImg from '../assets/images/ring.png';
import earringsImg from '../assets/images/earrrings.png';
import banglesImg from '../assets/images/bangles.png';
import ankletsImg from '../assets/images/anklets.png';

const BrowseCollection = () => {
    const categories = [
        { id: 'necklace', name: 'Necklace', image: necklaceImg, link: '/categories/necklace' },
        { id: 'craft', name: 'Craft', image: craftImg, link: '/categories/craft' },
        { id: 'finger-ring', name: 'Finger Ring', image: fingerRingImg, link: '/categories/finger-ring' },
        { id: 'earrings', name: 'Earrings', image: earringsImg },
        { id: 'bangles', name: 'Bangles', image: banglesImg, link: '/categories/bangles' },
        { id: 'anklets', name: 'Anklets', image: ankletsImg },
    ];
    return (
        <div className="browse-collection-section">
            <h2 className="browse-collection-heading">BROWSE BY ARTIFICIAL JEWELLERY COLLECTION</h2>
            <div className="dj-divider">
                <span className="dj-line left"></span>
                <span className="dj-dot"></span>
                <span className="dj-line right"></span>
            </div>

            <div className="category-grid">
                {categories.map((category) => (
                    <Link to={category.link} key={category.id} className="category-item-link">
                        <div className="category-item">
                            <div className="category-image-wrapper">
                                <img src={category.image} alt={category.name} className="category-image" />
                            </div>
                            <p className="category-name">{category.name}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default BrowseCollection;