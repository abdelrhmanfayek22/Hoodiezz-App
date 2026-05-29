import React, { createContext, useState, useEffect } from 'react';
import * as Network from 'expo-network';

export const NetworkContext = createContext();

export function NetworkProvider({ children }) {
    const [isConnected, setIsConnected] = useState(true);

    useEffect(() => {
        const refreshConnection = async () => {
            try {
                const state = await Network.getNetworkStateAsync();
                setIsConnected(state.isConnected ?? true);
            } catch {
                setIsConnected(true);
            }
        };

        refreshConnection();
        const interval = setInterval(refreshConnection, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <NetworkContext.Provider value={{ isConnected }}>
            {children}
        </NetworkContext.Provider>
    );
}
