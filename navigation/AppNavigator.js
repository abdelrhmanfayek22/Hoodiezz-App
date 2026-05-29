import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import ContactScreen from '../screens/ContactScreen';
import DeliveryScreen from '../screens/DeliveryScreen';
import OrderConfirmationScreen from '../screens/OrderConfirmationScreen';
import HoodieDetailsScreen from '../screens/HoodieDeatailsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import OrderDetailsScreen from '../screens/OrderDetailsScreen';
import ProductUploadScreen from '../screens/ProductUploadScreen';
import BarcodeScannerScreen from '../screens/BarcodeScannerScreen';
import StoreLocatorScreen from '../screens/StoreLocatorScreen';
import WishlistScreen from '../screens/WishlistScreen';
import OrderHistoryScreen from '../screens/OrderHistoryScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Cart" component={CartScreen} />
            <Tab.Screen name="Wishlist" component={WishlistScreen} />
            <Tab.Screen name="OrderHistory" component={OrderHistoryScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
            <Tab.Screen name="Contact" component={ContactScreen} />
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <NavigationContainer
            linking={{
                prefixes: ['hoodiezz://', 'https://hoodiezz.app'],
                config: {
                    screens: {
                        Login: 'login',
                        Main: {
                            screens: {
                                Home: 'home',
                                Cart: 'cart',
                                Wishlist: 'wishlist',
                                OrderHistory: 'orders',
                                Profile: 'profile',
                                Contact: 'contact',
                            },
                        },
                        ProductDetails: 'product/:id',
                        Delivery: 'checkout',
                        OrderConfirmation: 'confirmation',
                        OrderDetails: 'order/:id',
                        ProductUpload: 'upload',
                        BarcodeScanner: 'scanner',
                        StoreLocator: 'locator',
                    },
                },
            }}
        >
            <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Main" component={MainTabs} />
                <Stack.Screen name="ProductDetails" component={HoodieDetailsScreen} />
                <Stack.Screen name="Delivery" component={DeliveryScreen} />
                <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
                <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
                <Stack.Screen name="ProductUpload" component={ProductUploadScreen} />
                <Stack.Screen name="BarcodeScanner" component={BarcodeScannerScreen} />
                <Stack.Screen name="StoreLocator" component={StoreLocatorScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
