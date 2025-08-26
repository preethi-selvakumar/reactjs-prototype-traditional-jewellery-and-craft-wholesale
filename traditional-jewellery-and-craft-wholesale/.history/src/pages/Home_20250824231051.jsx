import React from 'react';
import Navbar from '../components/Navbar'; 
import BrowseCollection from '../components/BrowseCollection';
import HomeContent from '../components/HomeContent';
import MehandiRust from '../components/MehandiRust';
import DesignerJewellery from '../components/DesignerJewellery';
import ImitationJewellery from '../components/ImitationJewellery';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div>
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