import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe } from 'react-icons/fa';

// Importing map image
import mapImage from '../assets/images/map.png';

const HeadOfficeDetails = () => {
    return (
        <div className="head-office-section">
            <h2 className="ho-heading">Contact Us</h2>
            <div className="ho-container">
                <div className="ho-content-left">
                    <h3>HEAD OFFICE</h3>
                    <div className="ho-detail-item">
                        <FaMapMarkerAlt className="ho-icon" />
                        <p className="ho-label">Address :</p>
                        <p className="ho-value">
                            Manek Ratna<br />
                            3rd Floor, Block No. 3D4,<br />
                            Ryna Arcade, Zakeria Road, Malad (West),<br />
                            Maharashtra, Mumbai, Pincode : 400064
                        </p>
                    </div>
                    <div className="ho-detail-item">
                        <FaPhoneAlt className="ho-icon" />
                        <p className="ho-label">Phone :</p>
                        <p className="ho-value">+91-9930955640 | +91-9820212293</p>
                    </div>
                    <div className="ho-detail-item">
                        <FaEnvelope className="ho-icon" />
                        <p className="ho-label">Email :</p>
                        <p className="ho-value">info@Manekratna.Com</p>
                    </div>
                    <div className="ho-detail-item">
                        <FaGlobe className="ho-icon" />
                        <p className="ho-label">Website :</p>
                        <p className="ho-value">www.Manekratna.Com</p>
                    </div>
                </div>
                <div className="ho-map-right">
                    <img src={mapImage} alt="Office Location Map" className="ho-map-image" />
                </div>
            </div>
        </div>
    );
};

export default HeadOfficeDetails;