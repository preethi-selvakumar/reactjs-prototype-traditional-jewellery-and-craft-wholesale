import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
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
    const navigate = useNavigate();

    // Create a function to handle clicks
    const handleAction = (e) => {
        // Prevent the default link behavior
        e.preventDefault();

        // Check if the user is logged in
        if (!isLoggedIn) {
            // If not logged in, show an alert
            alert('Please login or sign up to continue.');

            // After the user clicks OK, redirect them to the signup page
            navigate('/signup');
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