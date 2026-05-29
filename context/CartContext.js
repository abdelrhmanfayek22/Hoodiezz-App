import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CartContext = createContext({
    cart: [],
    addToCart: () => {},
    removeFromCart: () => {},
    clearCart: () => {},
});
CartContext.displayName = 'CartContext';

const STORAGE_KEY = '@hoodiezz_cart';

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const loadCart = async () => {
            try {
                const json = await AsyncStorage.getItem(STORAGE_KEY);
                if (json) setCart(JSON.parse(json));
            } catch {}
        };
        loadCart();
    }, []);

    useEffect(() => {
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cart)).catch(() => {});
    }, [cart]);

    const addToCart = (item) => {
        setCart((prevCart) => [...prevCart, item]);
    };

    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;