import React, { useContext } from 'react';
import { useAppContext } from '../context/AppContext';

// Import all your components
import Navbar from '../components/Navbar';
import BrowseCollection from '../components/BrowseCollection';
import HomeContent from '../components/HomeContent';
import MehandiRust from '../components/MehandiRust';
import DesignerJewellery from '../components/DesignerJewellery';
import ManekRatna from '../components/ManekRatna';
import ImitationJewellery from '../components/ImitationJewellery';
import Footer from '../components/Footer';

const Home = () => {
    // Get the login status from your AppContext
    const { isLoggedIn } = useAppContext();

    // Create a function to handle clicks
    const handleAction = (e) => {
        // Prevent the default link behavior
        e.preventDefault();

        // Check if the user is logged in
        if (!isLoggedIn) {
            // If not logged in, show an alert
            alert('Please login or sign up to continue.');
            // No redirection here.
        }
    };

    return (
        <div> {/* இங்கு onClick={handleAction} நீக்கப்பட்டுள்ளது. */}
            <Navbar />
            {/* இப்போது, onClick-ஐ தனித்தனி components-க்குச் சேர்க்கலாம். */}
            <div onClick={handleAction}>
                <HomeContent />
                <MehandiRust />
                <BrowseCollection />
                <DesignerJewellery />
                <ManekRatna />
                <ImitationJewellery />
            </div>
            <Footer />
        </div>
    );
};

export default Home;