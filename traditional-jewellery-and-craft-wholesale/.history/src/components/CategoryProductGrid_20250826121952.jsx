import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { mergedProducts } from '../data/mergedProducts'; // Import mergedProducts

const CategoryProductGrid = () => {
    const { 
        addToCart, 
        filteredProducts, 
        selectedSort, 
        setSelectedSort, 
        selectedAvailability, 
        selectedTags, 
        selectedColors, 
        selectedPlatings,
    } = useAppContext();

    const handleAddToCart = (product) => {
        alert(`${product.name} added to the cart!`);
        addToCart(product);
    };

    const handleSortChange = (event) => {
        setSelectedSort(event.target.value);
    };

    const isFilterActive = 
        selectedAvailability.length > 0 || 
        selectedTags.length > 0 || 
        selectedColors.length > 0 || 
        selectedPlatings.length > 0 ||
        selectedSort !== 'default';

    // Conditionally use filteredProducts or the original data
    const productsToDisplay = isFilterActive ? filteredProducts : mergedProducts;

    return (
        <div className="category-products-container">
            <div className="category-header">
                <h2 className="category-heading">Categories</h2>
                <div className="sort-by-container">
                    <span>Sort by:</span>
                    <select
                        name="sort"
                        id="sort-select"
                        value={selectedSort}
                        onChange={handleSortChange}
                    >
                        <option value="default">Default</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            <div className="category-products-grid">
                {productsToDisplay.length > 0 ? (
                    productsToDisplay.map((product) => (
                        <div key={product.id} className="bride-product-card">
                            <Link to={`/product/${product.id}`} className="bride-product-link">
                                <img src={product.image} alt={product.name} className="bride-product-image" />
                                <h3 className="bride-product-name">{product.name}</h3>
                                <div className="bride-product-prices">
                                    <p className="bride-price">{product.price}</p>
                                    <p className="bride-price-old">{product.priceOld}</p>
                                </div>
                            </Link>
                            <button
                                className="add-to-cart-btn"
                                onClick={() => handleAddToCart(product)}
                            >
                                add to cart
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="no-products-found">
                        <p>No products found matching your filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryProductGrid;