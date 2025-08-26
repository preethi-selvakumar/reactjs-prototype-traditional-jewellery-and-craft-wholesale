// src/components/CompanyProfile.js

import React from 'react';

const CompanyProfile = () => {
    return (
        <div className="company-profile-card">
            <h2 className="company-profile-heading">Company Profile</h2>
            <p className="company-name">Sample Jewellery</p>
            <div className="company-details">
                <p>No 262,272, 4th Street, Saibaba Colony, Coimbatore - 641011 (K.K.Pudur)</p>
                <p>Show Phone Number</p>
                <p>Www.Jewellery.In</p>
                <p>Open Now :Mon - Sun - 09:00 Am - 09:00 Pm</p>
                <p className="disclaimer">Hours And Services May Be Differ</p>
            </div>
        </div>
    );
};

export default CompanyProfile;