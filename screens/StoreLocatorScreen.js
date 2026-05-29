import React, { useContext } from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';

const stores = [
    {
        id: 1,
        name: 'Hoodiezz Downtown',
        address: '123 Fashion St, Cairo',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=30.0444,31.2357',
    },
    {
        id: 2,
        name: 'Hoodiezz Alexandria',
        address: '45 Corniche Road, Alexandria',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=31.2001,29.9187',
    },
];

export default function StoreLocatorScreen() {
    const { theme } = useContext(ThemeContext);

    const openMap = (url) => {
        Linking.openURL(url);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>            
            <Text style={[styles.title, { color: theme.text }]}>Store Locator</Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Find our nearby Hoodiezz stores.</Text>
            {stores.map((store) => (
                <View key={store.id} style={[styles.storeCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>                    
                    <Text style={[styles.storeName, { color: theme.text }]}>{store.name}</Text>
                    <Text style={[styles.storeAddress, { color: theme.textSecondary }]}>{store.address}</Text>
                    <TouchableOpacity style={[styles.mapButton, { backgroundColor: theme.accent }]} onPress={() => openMap(store.mapUrl)}>
                        <Text style={styles.mapButtonText}>Open in Maps</Text>
                    </TouchableOpacity>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#777',
        marginBottom: 20,
    },
    storeCard: {
        borderRadius: 18,
        padding: 18,
        borderWidth: 1,
        marginBottom: 16,
    },
    storeName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    storeAddress: {
        fontSize: 14,
        marginBottom: 12,
    },
    mapButton: {
        padding: 12,
        borderRadius: 14,
        alignItems: 'center',
    },
    mapButtonText: {
        color: '#fff',
        fontWeight: '700',
    },
});
