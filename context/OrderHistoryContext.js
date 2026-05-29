import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const OrderHistoryContext = createContext();

const STORAGE_KEY = '@hoodiezz_orders';

export function OrderHistoryProvider({ children }) {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const loadOrders = async () => {
            try {
                const json = await AsyncStorage.getItem(STORAGE_KEY);
                if (json) setOrders(JSON.parse(json));
            } catch {}
        };
        loadOrders();
    }, []);

    useEffect(() => {
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(orders)).catch(() => {});
    }, [orders]);

    const addOrder = (order) => {
        setOrders((prevOrders) => [{ ...order, id: Date.now() }, ...prevOrders]);
    };

    const getOrders = () => orders;

    const getOrderById = (id) => orders.find((order) => order.id === id);

    const clearOrderHistory = () => {
        setOrders([]);
    };

    return (
        <OrderHistoryContext.Provider value={{ orders, addOrder, getOrders, getOrderById, clearOrderHistory }}>
            {children}
        </OrderHistoryContext.Provider>
    );
}
