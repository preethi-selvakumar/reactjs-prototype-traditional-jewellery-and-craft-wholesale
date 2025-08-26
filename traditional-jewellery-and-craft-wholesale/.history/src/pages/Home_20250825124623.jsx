import React, { useContext } from 'react';
// useNavigate இனி Home component-ல் தேவையில்லை என்பதால், அதை நீக்கிவிட்டேன்
// import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

// Import all your components
import Navbar from '../components/Navbar';
import BrowseCollection from '../components/BrowseCollection';
import HomeContent from '../components/HomeContent';
import MehandiRust from '../components/MehandiRust';
import DesignerJewellery from '../components/DesignerJewellery';
import ImitationJewellery from '../components/ImitationJewellery';
import Footer from '../components/Footer';

const Home = () => {
    // Get the login status from your AppContext
    const { isLoggedIn } = useAppContext();
    // useNavigate இனி தேவையில்லை
    // const navigate = useNavigate();

    // Create a function to handle clicks
    const handleAction = (e) => {
        // Prevent the default link behavior
        // இது Home component-ன் எந்தப் பகுதியைக் கிளிக் செய்தாலும்,
        // அதன் default Link அல்லது Button action-ஐ தடுக்கும்.
        e.preventDefault();

        // Check if the user is logged in
        if (!isLoggedIn) {
            // If not logged in, show an alert
            alert('Please login or sign up to continue.');
            // இங்கு எந்த navigate-ம் இல்லை, அதனால் பக்கம் மாறாது.
        }
    };

    return (
        <div onClick={handleAction}> {/* This will handle clicks on the entire page */}
            <Navbar />
            <HomeContent />
            <MehandiRust />
            <BrowseCollection />
            <DesignerJewellery />
            <ImitationJewellery />
            <Footer />
        </div>
    );
};

export default Home;