import React from 'react';
// Import Link from react-router-dom
import { Link } from 'react-router-dom';

// Import your images here
import necklaceImage from '../assets/images/jewel-1.jpg';
import banglesImage from '../assets/images/jewel-4.jpg';
import pakistaniJewelleryImage from '../assets/images/jewell-bg.jpg';
// Import the new side image for the Pakistani section
import pakistaniSideImage from '../assets/images/pak-jewel.png';

const MehandiRust = () => {
    return (
        <div className="mehandi-rust-container">
            <h2 className="collection-heading">MEHENDI RUST & PAKISTANI COLLECTION</h2>
            <div className="dj-divider">
                <span className="dj-line left"></span>
                <span className="dj-dot"></span>
                <span className="dj-line right"></span>
            </div>

            <div className="collection-grid">
                <div className="grid-item necklace-item">
                    <Link to="/necklace-page" className="item-link">
                        <img src={necklaceImage} alt="Necklace" className="item-image" />
                        <button className="collection-button">necklace</button>
                    </Link>
                </div>
                <div className="grid-item bangles-item">
                    <Link to="/bangles-page" className="item-link">
                        <img src={banglesImage} alt="Bangles" className="item-image" />
                        <button className="collection-button">bangles</button>
                    </Link>
                </div>
            </div>

            <div className="pakistani-jewellery-container">
                <Link to="/pakistani-jewellery-page" className="pakistani-jewellery-link">
                    <img src={pakistaniJewelleryImage} alt="Pakistani Jewellery" className="pakistani-jewellery-image" />
                    <div className="overlay"></div>
                    <div className="overlay-content">
                        <button className="pakistani-button">pakistani <br />jewellery</button>
                    </div>
                    {/* New div for the image on the left side of the overlay */}
                    <div className="overlay-image-left">
                         <img src={pakistaniSideImage} alt="Pakistani Jewellery" />
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default MehandiRust;