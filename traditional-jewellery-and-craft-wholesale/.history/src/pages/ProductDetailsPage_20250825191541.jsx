import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductDetailsCard from '../components/ProductDetailsCard';
import { manakRatnaProductMap } from '../data/manakratnaproducts'; // This needs to match the correct import name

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
        return <div>Product not found!</div>;
    }

    return (
        <div>
            <ProductDetailsCard product={product} />
        </div>
    );
};

export default ProductDetails;