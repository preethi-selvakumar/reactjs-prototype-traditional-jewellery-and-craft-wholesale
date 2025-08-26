import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import { mergedProducts } from '../data/mergedProducts';
import { categoryProducts } from '../data/categoryProducts'; // Import categoryProducts

const AppContext = createContext();

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM':
            const existingItem = state.find((item) => item.id === action.payload.id);
            if (existingItem) {
                return state.map((item) =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...state, { ...action.payload, quantity: 1 }];
        case 'SET_CART':
            return action.payload;

        case 'UPDATE_QUANTITY':
            return state.map(item =>
                item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
            );

        case 'REMOVE_ITEM':
            return state.filter(item => item.id !== action.payload.id);

        case 'CLEAR_CART':
            return [];
        default:
            return state;
    }
};

export const AppProvider = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [cartItems, dispatch] = useReducer(
        cartReducer,
        [],
        (initialState) => {
            try {
                const storedCartItems = localStorage.getItem('cartItems');
                return storedCartItems ? JSON.parse(storedCartItems) : initialState;
            } catch (error) {
                console.error("Failed to load cart from localStorage", error);
                return initialState;
            }
        }
    );

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [registeredUsers, setRegisteredUsers] = useState(() => {
        try {
            const storedUsers = localStorage.getItem('registeredUsers');
            return storedUsers ? JSON.parse(storedUsers) : [];
        } catch (error) {
            console.error("Failed to load users from localStorage", error);
            return [];
        }
    });

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedAvailability, setSelectedAvailability] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);
    const [selectedColors, setSelectedColors] = useState([]);
    const [selectedPlatings, setSelectedPlatings] = useState([]);
    const [selectedSort, setSelectedSort] = useState('default');
    const [filteredProducts, setFilteredProducts] = useState(mergedProducts);
    const [isFilterActive, setIsFilterActive] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
        } catch (error) {
            console.error("Failed to save cart to localStorage", error);
        }
    }, [cartItems]);

    useEffect(() => {
        try {
            localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        } catch (error) {
            console.error("Failed to save users to localStorage", error);
        }
    }, [registeredUsers]);

    // Main Filtering and Sorting Logic
    useEffect(() => {
        const anyFilterActive =
            searchQuery ||
            selectedAvailability.length > 0 ||
            selectedTags.length > 0 ||
            selectedColors.length > 0 ||
            selectedPlatings.length > 0 ||
            selectedSort !== 'default';

        setIsFilterActive(anyFilterActive);

        // CHANGE THIS LINE: Filter from categoryProducts if no other filters are active.
        // If filters are active, start with the merged products to search the entire catalog.
        let filtered = anyFilterActive && !selectedSort === 'default' ? mergedProducts : categoryProducts;

        if (searchQuery) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (selectedAvailability.includes('Exclude Out of Stock')) {
            filtered = filtered.filter(product => !product.outOfStock);
        }
        if (selectedAvailability.includes('Only Bulk Products')) {
            filtered = filtered.filter(product => product.isBulk);
        }

        if (selectedTags.length > 0) {
            filtered = filtered.filter(product =>
                product.tags && selectedTags.some(tag => product.tags.includes(tag))
            );
        }

        if (selectedColors.length > 0) {
            filtered = filtered.filter(product =>
                product.colors && selectedColors.some(color => product.colors.includes(color))
            );
        }

        if (selectedPlatings.length > 0) {
            filtered = filtered.filter(product =>
                product.platings && selectedPlatings.some(plating => product.platings.includes(plating))
            );
        }

        const sorted = [...filtered];
        if (selectedSort === 'price-asc') {
            sorted.sort((a, b) => {
                const priceA = parseFloat(a.price.replace(/[^0-9.]/g, ''));
                const priceB = parseFloat(b.price.replace(/[^0-9.]/g, ''));
                return priceA - priceB;
            });
        } else if (selectedSort === 'price-desc') {
            sorted.sort((a, b) => {
                const priceA = parseFloat(a.price.replace(/[^0-9.]/g, ''));
                const priceB = parseFloat(b.price.replace(/[^0-9.]/g, ''));
                return priceB - priceA;
            });
        }

        setFilteredProducts(sorted);
    }, [searchQuery, selectedAvailability, selectedTags, selectedColors, selectedPlatings, selectedSort]);

    const registerUser = (email, password) => {
        const emailExists = registeredUsers.some(user => user.email === email);
        if (emailExists) {
            return { success: false, message: 'Email already exists. Please login.' };
        }
        const newUser = { email, password };
        setRegisteredUsers(prevUsers => [...prevUsers, newUser]);
        return { success: true, message: 'Signup Successful!' };
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const addToCart = (product) => {
        dispatch({ type: 'ADD_ITEM', payload: product });
    };

    const updateQuantity = (id, quantity) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    };

    const removeFromCart = (id) => {
        dispatch({ type: 'REMOVE_ITEM', payload: { id } });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    const getCartCount = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    const contextValue = {
        isMenuOpen,
        toggleMenu,
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getCartCount,
        isLoggedIn,
        setIsLoggedIn,
        registeredUsers,
        registerUser,
        selectedAvailability,
        setSelectedAvailability,
        selectedTags,
        setSelectedTags,
        selectedColors,
        setSelectedColors,
        selectedPlatings,
        setSelectedPlatings,
        searchQuery,
        setSearchQuery,
        selectedSort,
        setSelectedSort,
        filteredProducts,
        isFilterActive,
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    return useContext(AppContext);
};