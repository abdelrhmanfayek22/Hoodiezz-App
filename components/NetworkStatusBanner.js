import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NetworkContext } from '../context/NetworkContext';

export default function NetworkStatusBanner() {
    const { isConnected } = useContext(NetworkContext);

    if (isConnected) {
        return null;
    }

    return (
        <View style={styles.banner}>
            <Text style={styles.text}>📵 No Internet Connection</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    banner: {
        backgroundColor: '#d10000',
        paddingVertical: 8,
        paddingHorizontal: 16,
        alignItems: 'center',
    },
    text: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
});
