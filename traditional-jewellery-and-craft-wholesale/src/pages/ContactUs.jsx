import React from 'react';
import Navbar from '../components/Navbar';
import ContactContent from '../components/ContactContent';
import HeadOfficeDetails from '../components/HeadOfficeDetails';
import Footer from '../components/Footer';

const Contact = () => {
    return (
        <div>
            <Navbar />
            <ContactContent />
            <HeadOfficeDetails />
            <Footer />
        </div>
    );
};

export default Contact;