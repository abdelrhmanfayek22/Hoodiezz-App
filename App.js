import React, { useEffect } from 'react';
import AppNavigator from './navigation/AppNavigator';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { OrderHistoryProvider } from './context/OrderHistoryContext';
import { ThemeProvider } from './context/ThemeContext';
import { NetworkProvider } from './context/NetworkContext';
import { LocalizationProvider } from './context/LocalizationContext';
import { BatteryProvider } from './context/BatteryContext';
import NetworkStatusBanner from './components/NetworkStatusBanner';
import { registerForPushNotificationsAsync } from './services/NotificationService';

export default function App() {
  useEffect(() => {
    registerForPushNotificationsAsync().catch(() => {});
  }, []);

  return (
    <ThemeProvider>
      <LocalizationProvider>
        <NetworkProvider>
          <BatteryProvider>
            <CartProvider>
              <WishlistProvider>
                <OrderHistoryProvider>
                  <NetworkStatusBanner />
                  <AppNavigator />
                </OrderHistoryProvider>
              </WishlistProvider>
            </CartProvider>
          </BatteryProvider>
        </NetworkProvider>
      </LocalizationProvider>
    </ThemeProvider>
  );
}