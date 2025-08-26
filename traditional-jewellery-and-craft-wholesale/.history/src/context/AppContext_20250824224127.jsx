import React, { createContext, useContext, useReducer, useEffect } from 'react';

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
            return []; // Return an empty array to clear the cart

        default:
            return state;
    }
};

export const AppProvider = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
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

    useEffect(() => {
        try {
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
        } catch (error) {
            console.error("Failed to save cart to localStorage", error);
        }
    }, [cartItems]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const addToCart = (product) => {
        dispatch({ type: 'ADD_ITEM', payload: product });
    };

    // New functions for cart management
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
        clearCart, // ADDED: The clearCart function is now part of the context
        getCartCount,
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