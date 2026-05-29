import React, { useContext } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { ThemeContext } from '../context/ThemeContext';

export default function HoodieDetailsScreen({ route, navigation }) {
    const hoodie = route.params?.hoodie;

    const cartContext = useContext(CartContext) ?? {};
    const { addToCart } = cartContext;
    const { addToWishlist, isInWishlist } = useContext(WishlistContext);
    const { theme } = useContext(ThemeContext);

    function handleAdd() {
        if (!hoodie || typeof addToCart !== 'function') return;
        addToCart(hoodie);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        Alert.alert('Added to cart');
    }

    function handleWishlist() {
        if (!hoodie) return;
        addToWishlist(hoodie);
        Haptics.selectionAsync();
        Alert.alert(isInWishlist(hoodie.id) ? 'Already in wishlist' : 'Saved to wishlist');
    }

    if (!hoodie) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>No hoodie selected</Text>
                <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
                    <Text style={styles.buttonText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>            
            <Image source={{ uri: hoodie.image }} style={styles.image} />

            <Text style={[styles.title, { color: theme.text }]}>{hoodie.title}</Text>

            <Text style={[styles.price, { color: theme.accent }]}>{hoodie.price} EGP</Text>

            <Text style={[styles.desc, { color: theme.textSecondary }]}>{hoodie.description}</Text>

            <TouchableOpacity style={[styles.button, { backgroundColor: theme.accent }]} onPress={handleAdd}>
                <Text style={styles.buttonText}>Add To Cart</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.secondaryButton, { borderColor: theme.border }]} onPress={handleWishlist}>
                <Text style={[styles.secondaryButtonText, { color: theme.text }]}>{isInWishlist(hoodie?.id) ? 'Saved to Wishlist' : 'Save to Wishlist'}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
    },

    image: {
        width: '100%',
        height: 360,
        borderRadius: 25,
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 20,
    },

    price: {
        fontSize: 24,
        color: '#0a8f3d',
        marginVertical: 10,
    },

    desc: {
        fontSize: 16,
        color: '#666',
    },

    button: {
        backgroundColor: '#111',
        marginTop: 35,
        padding: 18,
        borderRadius: 18,
        alignItems: 'center',
    },

    secondaryButton: {
        marginTop: 12,
        padding: 16,
        borderRadius: 18,
        borderWidth: 1,
        alignItems: 'center',
    },

    secondaryButtonText: {
        fontWeight: 'bold',
        fontSize: 16,
    },

    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
});
