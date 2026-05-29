import React, { useContext } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Image,
} from 'react-native';
import { CartContext } from '../context/CartContext';
import { ThemeContext } from '../context/ThemeContext';

export default function CartScreen({ navigation }) {
    const cartContext = useContext(CartContext) ?? {};
    const { cart = [], removeFromCart } = cartContext;
    const { theme } = useContext(ThemeContext);

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const handleRemove = (id) => {
        if (typeof removeFromCart === 'function') {
            removeFromCart(id);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <Text style={[styles.heading, { color: theme.text }]}>🛒 Your Cart</Text>

            <FlatList
                data={cart}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={{ uri: item.image }} style={styles.image} />

                        <View style={{ flex: 1 }}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.price}>{item.price} EGP</Text>

                            <TouchableOpacity
                                style={styles.removeButton}
                                onPress={() => handleRemove(item.id)}
                            >
                                <Text style={styles.removeText}>Remove</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />

            <Text style={[styles.total, { color: theme.accent }]}>Total: {total} EGP</Text>

            <TouchableOpacity
                style={[styles.checkoutButton, { backgroundColor: theme.accent }]}
                onPress={() => navigation.navigate('Delivery')}
            >
                <Text style={styles.checkoutText}>Checkout</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: '#f5f5f5',
    },

    heading: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    card: {
        backgroundColor: '#fff',
        flexDirection: 'row',
        padding: 10,
        marginBottom: 15,
        borderRadius: 18,
        elevation: 5,
    },

    image: {
        width: 100,
        height: 100,
        borderRadius: 15,
        marginRight: 10,
    },

    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },

    price: {
        color: 'green',
        marginVertical: 8,
    },

    removeButton: {
        backgroundColor: '#ff4444',
        padding: 10,
        borderRadius: 10,
        width: 100,
    },

    removeText: {
        color: '#fff',
        textAlign: 'center',
    },

    total: {
        fontSize: 24,
        fontWeight: 'bold',
        marginVertical: 20,
    },

    checkoutButton: {
        backgroundColor: '#111',
        padding: 18,
        borderRadius: 18,
        alignItems: 'center',
    },

    checkoutText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
