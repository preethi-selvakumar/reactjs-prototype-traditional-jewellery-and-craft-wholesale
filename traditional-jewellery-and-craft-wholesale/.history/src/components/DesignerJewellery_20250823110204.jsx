import React from 'react';

// Importing local images
import templeJewel from '../assets/images/temple-jewel.png';
import mirrorJewel from '../assets/images/mirror-jewel.jpg';
import kundanJewel from '../assets/images/kundan-jewel.jpg';
import polkiJewel from '../assets/images/polki-jewel.jpeg';
import antiqueJewel from '../assets/images/antique-jewel.jpg';
import fabricJewel from '../assets/images/fabric-jewel.jpg';
import templeJewel1 from '../assets/images/temple.jpeg';
import fancyJewel from '../assets/images/fancy.jpg';

const DesignerJewellery = () => {
    // List of jewellery items with local image imports
    const jewelleryItems = [
        { name: 'temple jewell', image: templeJewel },
        { name: 'mirror jewell', image: mirrorJewel },
        { name: 'kundan jewell', image: kundanJewel },
        { name: 'polki jewell', image: polkiJewel },
        { name: 'antique jewell', image: antiqueJewel },
        { name: 'fabric jewell', image: fabricJewel },
        { name: 'temple jewell', image: templeJewel1 },
        { name: 'fancy jewell', image: fancyJewel },
    ];

    return (
        <div className="dj-container">
            <h2 className="dj-heading">DESIGNER JEWELLERY</h2>
            <div className="dj-divider">
                <span className="dj-line left"></span>
                <span className="dj-dot"></span>
                <span className="dj-line right"></span>
            </div>
            <div className="dj-grid">
                {jewelleryItems.map((item, index) => (
                    <div key={index} className="dj-item">
                        <img src={item.image} alt={item.name} className="dj-item-image" />
                        <p className="dj-item-name">{item.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DesignerJewellery;