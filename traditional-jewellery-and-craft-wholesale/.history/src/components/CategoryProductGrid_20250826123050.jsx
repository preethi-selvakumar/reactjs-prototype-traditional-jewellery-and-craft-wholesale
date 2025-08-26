import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { categoryProducts } from '../data/categoryProducts'; // Import your specific category products

const CategoryProductGrid = () => {
    const {
        addToCart,
        filteredProducts,
        selectedSort,
        setSelectedSort,
        isFilterActive, // Get the filter status from context
    } = useAppContext();

    const handleAddToCart = (product) => {
        alert(`${product.name} added to the cart!`);
        addToCart(product);
    };

    const handleSortChange = (event) => {
        setSelectedSort(event.target.value);
    };

    // Use a conditional expression to choose the products to display
    const productsToDisplay = isFilterActive ? filteredProducts : categoryProducts;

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