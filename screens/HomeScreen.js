import React, { useEffect, useState, useContext } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    TextInput,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WishlistContext } from '../context/WishlistContext';
import { BatteryContext } from '../context/BatteryContext';
import { ThemeContext } from '../context/ThemeContext';
import { LocalizationContext } from '../context/LocalizationContext';
import { NetworkContext } from '../context/NetworkContext';

const categories = [
    { key: 'all', labelKey: 'all' },
    { key: 'new', labelKey: 'new' },
    { key: 'bestSeller', labelKey: 'bestSeller' },
    { key: 'top', labelKey: 'top' },
    { key: 'offer', labelKey: 'offer' },
    { key: 'hot', labelKey: 'hot' },
];

const categoryFilterMap = {
    all: 'All',
    new: 'New',
    bestSeller: 'Best Seller',
    top: 'Top',
    offer: 'Offer',
    hot: 'Hot',
};

const demoProducts = [
    {
        id: 1,
        title: 'Women’s Soft Knit Sweater',
        price: 329,
        image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Comfortable cotton blend sweater with a soft feel and modern style.',
        badge: 'New',
        badgeKey: 'new',
    },
    {
        id: 2,
        title: 'Men’s Relaxed Cargo Pants',
        price: 379,
        image: 'https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Everyday cargo pants with practical pockets and a relaxed fit.',
        badge: 'Best Seller',
        badgeKey: 'bestSeller',
    },
    {
        id: 3,
        title: 'Denim Jacket',
        price: 499,
        image: 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Lightweight denim jacket with a vintage wash for upgraded style.',
        badge: 'Top',
        badgeKey: 'top',
    },
    {
        id: 4,
        title: 'Basic T-Shirt Pack',
        price: 199,
        image: 'https://images.pexels.com/photos/1002643/pexels-photo-1002643.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Classic everyday tee pack in breathable cotton. Available in multiple colors.',
        badge: 'Offer',
        badgeKey: 'offer',
    },
    {
        id: 5,
        title: 'High Waist Jeans',
        price: 439,
        image: 'https://images.pexels.com/photos/2983460/pexels-photo-2983460.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Classic straight jeans with a flattering high waist cut.',
        badge: 'Hot',
        badgeKey: 'hot',
    },
    {
        id: 6,
        title: 'Casual Slip-On Shoes',
        price: 289,
        image: 'https://images.pexels.com/photos/19090/pexels-photo-19090.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Easy wearing slip-on shoes with soft cushioning for daily comfort.',
        badge: 'New',
        badgeKey: 'new',
    },
];

export default function HomeScreen({ navigation }) {
    const { addToWishlist, isInWishlist } = useContext(WishlistContext);
    const { batteryLevel, lowBattery } = useContext(BatteryContext);
    const { theme } = useContext(ThemeContext);
    const { currencySymbol, strings, locale } = useContext(LocalizationContext);
    const { isConnected } = useContext(NetworkContext);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [search, setSearch] = useState('');
    const [products, setProducts] = useState(demoProducts);
    const [cachedProducts, setCachedProducts] = useState(demoProducts);
    const [stockLevels, setStockLevels] = useState({});

    useEffect(() => {
        const loadCachedProducts = async () => {
            try {
                const cached = await AsyncStorage.getItem('@hoodiezz_products');
                if (cached) {
                    setCachedProducts(JSON.parse(cached));
                }
            } catch (error) {
                console.log('Product cache load failed', error);
            }
        };
        loadCachedProducts();
    }, []);

    useEffect(() => {
        const cacheProducts = async () => {
            try {
                await AsyncStorage.setItem('@hoodiezz_products', JSON.stringify(demoProducts));
            } catch (error) {
                console.log('Product cache save failed', error);
            }
        };

        if (isConnected) {
            cacheProducts();
            setProducts(demoProducts);
        } else {
            setProducts(cachedProducts.length ? cachedProducts : demoProducts);
        }
    }, [isConnected, cachedProducts]);

    useEffect(() => {
        const filtered = (isConnected ? demoProducts : cachedProducts).filter((product) =>
            product.title.toLowerCase().includes(search.toLowerCase()) &&
            (selectedCategory === 'all' || product.badgeKey === selectedCategory)
        );
        setProducts(filtered);
    }, [selectedCategory, search, cachedProducts, isConnected]);

    useEffect(() => {
        const refreshStock = () => {
            const stock = {};
            products.forEach((product) => {
                const available = Math.random() > 0.4;
                stock[product.id] = available ? strings.stockInStock : strings.stockLimited;
            });
            setStockLevels(stock);
        };

        refreshStock();
        if (!lowBattery) {
            const interval = setInterval(refreshStock, 12000);
            return () => clearInterval(interval);
        }
    }, [lowBattery, products, strings]);
    const renderCategory = ({ item }) => (
        <TouchableOpacity
            style={[
                styles.categoryItem,
                selectedCategory === item.key && styles.categorySelected,
            ]}
            onPress={() => {
                setSelectedCategory(item.key);
                Haptics.selectionAsync();
            }}
        >
            <Text
                style={[
                    styles.categoryText,
                    selectedCategory === item.key &&
                    styles.categoryTextSelected,
                ]}
            >
                {strings[item.labelKey]}
            </Text>
        </TouchableOpacity>
    );
    const renderProduct = ({ item }) => (
        <View style={styles.productCard}>
            <TouchableOpacity
                onPress={() => navigation.navigate('ProductDetails', { hoodie: item })}
            >
                <Image source={{ uri: item.image }} style={styles.productImage} />
            </TouchableOpacity>
            <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{strings[item.badgeKey]}</Text>
            </View>
            <Text style={styles.productTitle}>{item.title}</Text>
            <Text style={styles.productPrice}>{item.price} {currencySymbol}</Text>
            <Text style={styles.stockText}>{stockLevels[item.id] || strings.stockChecking}</Text>
            <View style={styles.productActions}>
                <TouchableOpacity
                    style={[styles.wishlistButton, isInWishlist(item.id) && styles.wishlistSelected]}
                    onPress={() => {
                        addToWishlist(item);
                        Haptics.selectionAsync();
                    }}
                >
                    <Text style={styles.wishlistText}>{isInWishlist(item.id) ? strings.saved : strings.save}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.primaryButton, { backgroundColor: theme.accent }]}
                    onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                        navigation.navigate('ProductDetails', { hoodie: item });
                    }}
                >
                    <Text style={styles.primaryButtonText}>{strings.view}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <FlatList
                data={products}
                renderItem={renderProduct}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.productGrid}
                ListHeaderComponent={
                    <>
                        <View style={styles.header}>
                            <Text style={[styles.brand, { color: theme.text }]}>Hoodiezz</Text>
                            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Modern fashion for every season</Text>
                        </View>
                        <View style={styles.statusRow}>
                            <Text style={[styles.statusText, { color: theme.textSecondary }]}>{strings.battery}: {Math.round(batteryLevel * 100)}%</Text>
                            <Text style={[styles.statusText, { color: isConnected ? theme.success : theme.accent }]}> {isConnected ? strings.online : strings.offline} </Text>
                        </View>
                        {lowBattery && <Text style={[styles.statusBadge, { color: theme.accent, marginLeft: 20 }]}>{strings.batterySaver}</Text>}

                        <TextInput
                            style={[styles.searchInput, { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }]}
                            placeholder={strings.searchPlaceholder}
                            placeholderTextColor={theme.textSecondary}
                            value={search}
                            onChangeText={setSearch}
                        />

                        <View style={styles.banner}>
                            <Text style={styles.bannerTitle}>{strings.springSaleTitle}</Text>
                            <Text style={styles.bannerSubtitle}>{strings.springSaleSubtitle}</Text>
                        </View>

                        <View style={styles.quickActions}>
                            <TouchableOpacity style={[styles.quickButton, { borderColor: theme.border }]} onPress={() => navigation.navigate('StoreLocator')}>
                                <Text style={[styles.quickText, { color: theme.text }]}>{strings.storeLocator}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.quickButton, { borderColor: theme.border }]} onPress={() => navigation.navigate('BarcodeScanner')}>
                                <Text style={[styles.quickText, { color: theme.text }]}>{strings.barcodeScan}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.quickButton, { borderColor: theme.border }]} onPress={() => navigation.navigate('ProductUpload')}>
                                <Text style={[styles.quickText, { color: theme.text }]}>{strings.upload}</Text>
                            </TouchableOpacity>
                        </View>

                        <FlatList
                            data={categories}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item) => item.key}
                            renderItem={renderCategory}
                            contentContainerStyle={styles.categories}
                        />
                        <View style={{ height: 16 }} />
                    </>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 40,
        paddingBottom: 20,
    },
    brand: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 16,
        marginTop: 8,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 12,
    },
    statusText: {
        fontSize: 14,
    },
    statusBadge: {
        fontWeight: '700',
    },
    searchInput: {
        backgroundColor: '#f4f4f4',
        marginHorizontal: 20,
        borderRadius: 16,
        padding: 14,
        fontSize: 16,
        marginBottom: 20,
    },
    banner: {
        backgroundColor: '#111',
        marginHorizontal: 20,
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
    },
    bannerTitle: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    bannerSubtitle: {
        color: '#ddd',
        fontSize: 16,
    },
    quickActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 20,
        marginBottom: 20,
    },
    quickButton: {
        flex: 1,
        padding: 14,
        borderRadius: 16,
        borderWidth: 1,
        alignItems: 'center',
        marginRight: 10,
    },
    quickText: {
        fontSize: 14,
        fontWeight: '600',
    },
    categories: {
        paddingLeft: 20,
        paddingBottom: 16,
    },
    categoryItem: {
        backgroundColor: '#f2f2f2',
        borderRadius: 24,
        paddingVertical: 10,
        paddingHorizontal: 18,
        marginRight: 10,
    },
    categorySelected: {
        backgroundColor: '#111',
    },
    categoryText: {
        color: '#111',
        fontSize: 14,
        fontWeight: '600',
    },
    categoryTextSelected: {
        color: '#fff',
    },
    productGrid: {
        paddingHorizontal: 10,
        paddingBottom: 40,
    },
    row: {
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    productCard: {
        backgroundColor: '#fff',
        borderRadius: 24,
        width: '48%',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#eee',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 3,
    },
    productImage: {
        width: '100%',
        height: 180,
    },
    badgeContainer: {
        position: 'absolute',
        top: 12,
        left: 12,
        backgroundColor: '#111',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
    },
    productTitle: {
        paddingHorizontal: 12,
        paddingTop: 12,
        fontSize: 15,
        fontWeight: '700',
    },
    productPrice: {
        paddingHorizontal: 12,
        paddingBottom: 6,
        color: '#d10000',
        fontSize: 16,
        fontWeight: 'bold',
    },
    stockText: {
        paddingHorizontal: 12,
        paddingBottom: 8,
        color: '#555',
        fontSize: 12,
    },
    productActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingBottom: 12,
    },
    wishlistButton: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#111',
        alignItems: 'center',
    },
    wishlistSelected: {
        backgroundColor: '#111',
    },
    wishlistText: {
        fontSize: 14,
        fontWeight: '700',
    },
    primaryButton: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 16,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#fff',
        fontWeight: '700',
    },
});
