// src/pages/ProductDetails.js

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProductDetailsCard from '../components/ProductDetailsCard';
import MoreFromSeller from '../components/MoreFromSeller';
import CompanyProfile from '../components/CompanyProfile';
import ReviewsRatings from '../components/ReviewsRatings';
import SendMessage from '../components/SendMessage'; // <-- Import the new component
import { manakRatnaProductMap } from '../data/manakRatnaProducts';
import Footer from '../components/Footer';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        // Find the product using the shared data map
        const foundProduct = manakRatnaProductMap[id];
        if (foundProduct) {
            setProduct(foundProduct);
        }
    }, [id]);

    if (!product) {
        return (
            <>
                <Navbar />
                <div>Product not found!</div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="product-details-page-wrapper">
                <ProductDetailsCard product={product} />
                <MoreFromSeller />
                <CompanyProfile />
                <ReviewsRatings />
                {/* Add the new component here */}
                <SendMessage />
            </div>
            <Footer />
        </>
    );
};

export default ProductDetails;