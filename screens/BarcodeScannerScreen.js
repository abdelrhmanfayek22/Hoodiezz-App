import React, { useState, useEffect, useContext } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
    TextInput,
    Image,
    ScrollView,
} from 'react-native';

import {
    CameraView,
    useCameraPermissions,
} from 'expo-camera';

import * as ImagePicker from 'expo-image-picker';

import { ThemeContext } from '../context/ThemeContext';
import { CartContext } from '../context/CartContext';

export default function BarcodeScannerScreen({ navigation }) {
    const { theme } = useContext(ThemeContext);
    const { addToCart } = useContext(CartContext);

    const [permission, requestPermission] =
        useCameraPermissions();

    const [scanned, setScanned] = useState(false);
    const [loading, setLoading] = useState(false);

    const [barcodeData, setBarcodeData] = useState('');

    const [showAddProduct, setShowAddProduct] =
        useState(false);

    const [productName, setProductName] =
        useState('');

    const [productPrice, setProductPrice] =
        useState('');

    const [productImage, setProductImage] =
        useState(null);

    const [products, setProducts] = useState([
        {
            id: '1',
            name: 'Black Hoodie',
            barcode: '123456789',
            price: 49.99,
            image:
                'https://via.placeholder.com/300',
        },
        {
            id: '2',
            name: 'White Hoodie',
            barcode: '987654321',
            price: 59.99,
            image:
                'https://via.placeholder.com/300',
        },
    ]);

    useEffect(() => {
        requestPermission();
    }, []);

    const handleBarCodeScanned = ({ data }) => {
        setScanned(true);
        setBarcodeData(data);
        setLoading(true);

        const product = products.find(
            item => item.barcode === data
        );

        setTimeout(() => {
            setLoading(false);

            if (product) {
                Alert.alert(
                    'Product Found',
                    `${product.name}\n$${product.price}`,
                    [
                        {
                            text: 'Add To Cart',
                            onPress: () => {
                                addToCart(product);

                                Alert.alert(
                                    'Added To Cart',
                                    `${product.name} added successfully`
                                );
                            },
                        },
                        {
                            text: 'View Product',
                            onPress: () => {
                                navigation.navigate(
                                    'ProductDetails',
                                    { product }
                                );
                            },
                        },
                        {
                            text: 'Scan Again',
                            onPress: () => {
                                setScanned(false);
                            },
                        },
                    ]
                );
            } else {
                Alert.alert(
                    'Product Not Found',
                    'Would you like to add this product?',
                    [
                        {
                            text: 'Cancel',
                            onPress: () => {
                                setScanned(false);
                            },
                        },
                        {
                            text: 'Add Product',
                            onPress: () => {
                                setShowAddProduct(true);
                            },
                        },
                    ]
                );
            }
        }, 500);
    };

    const pickProductImage = async () => {
        const result =
            await ImagePicker.launchCameraAsync({
                mediaTypes:
                    ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 1,
            });

        if (!result.canceled) {
            setProductImage(result.assets[0].uri);
        }
    };

    const saveProduct = () => {
        if (!productName || !productPrice) {
            Alert.alert(
                'Missing Information',
                'Please fill all fields'
            );
            return;
        }

        const newProduct = {
            id: Date.now().toString(),
            name: productName,
            price: parseFloat(productPrice),
            barcode: barcodeData,
            image:
                productImage ||
                'https://via.placeholder.com/300',
        };

        setProducts(prev => [...prev, newProduct]);

        Alert.alert(
            'Success',
            `${productName} added successfully`
        );

        setProductName('');
        setProductPrice('');
        setProductImage(null);
        setShowAddProduct(false);
        setScanned(false);
    };

    if (!permission) {
        return (
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor:
                            theme.background,
                    },
                ]}
            >
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor:
                            theme.background,
                    },
                ]}
            >
                <Text
                    style={[
                        styles.message,
                        { color: theme.text },
                    ]}
                >
                    Camera permission denied
                </Text>

                <TouchableOpacity
                    style={[
                        styles.button,
                        {
                            backgroundColor:
                                theme.accent,
                        },
                    ]}
                    onPress={requestPermission}
                >
                    <Text style={styles.buttonText}>
                        Grant Permission
                    </Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView
            style={{
                flex: 1,
                backgroundColor: theme.background,
            }}
            contentContainerStyle={{
                padding: 20,
                alignItems: 'center',
            }}
        >
            <Text
                style={[
                    styles.title,
                    { color: theme.text },
                ]}
            >
                Smart Product Scanner
            </Text>

            <Text
                style={[
                    styles.subtitle,
                    {
                        color:
                            theme.textSecondary,
                    },
                ]}
            >
                Scan product QR or barcode to add to cart or catalog
            </Text>

            <View style={styles.scannerContainer}>
                <CameraView
                    style={StyleSheet.absoluteFillObject}
                    barcodeScannerSettings={{
                        barcodeTypes: [
                            'qr',
                            'ean13',
                            'ean8',
                            'upc_a',
                            'upc_e',
                            'code128',
                            'code39',
                        ],
                    }}
                    onBarcodeScanned={
                        scanned
                            ? undefined
                            : handleBarCodeScanned
                    }
                />

                <View style={styles.overlay}>
                    <View style={styles.scanBox} />
                </View>
            </View>

            <Text
                style={[
                    styles.resultText,
                    {
                        color:
                            theme.textSecondary,
                    },
                ]}
            >
                {barcodeData
                    ? `Last Scan: ${barcodeData}`
                    : 'Scan a barcode'}
            </Text>

            {showAddProduct && (
                <View
                    style={[
                        styles.formContainer,
                        {
                            backgroundColor:
                                theme.card,
                        },
                    ]}
                >
                    <Text
                        style={[
                            styles.formTitle,
                            { color: theme.text },
                        ]}
                    >
                        Add New Product
                    </Text>

                    <TouchableOpacity
                        style={styles.imagePicker}
                        onPress={pickProductImage}
                    >
                        {productImage ? (
                            <Image
                                source={{
                                    uri: productImage,
                                }}
                                style={styles.productImage}
                            />
                        ) : (
                            <Text
                                style={{
                                    color:
                                        theme.textSecondary,
                                }}
                            >
                                Take Product Picture
                            </Text>
                        )}
                    </TouchableOpacity>

                    <TextInput
                        placeholder="Product Name"
                        placeholderTextColor="#999"
                        value={productName}
                        onChangeText={setProductName}
                        style={[
                            styles.input,
                            {
                                color: theme.text,
                                borderColor:
                                    theme.border,
                            },
                        ]}
                    />

                    <TextInput
                        placeholder="Product Price"
                        placeholderTextColor="#999"
                        value={productPrice}
                        onChangeText={setProductPrice}
                        keyboardType="numeric"
                        style={[
                            styles.input,
                            {
                                color: theme.text,
                                borderColor:
                                    theme.border,
                            },
                        ]}
                    />

                    <TouchableOpacity
                        style={[
                            styles.saveButton,
                            {
                                backgroundColor:
                                    theme.accent,
                            },
                        ]}
                        onPress={saveProduct}
                    >
                        <Text style={styles.buttonText}>
                            Save Product
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            {scanned && !showAddProduct && (
                <TouchableOpacity
                    style={[
                        styles.button,
                        {
                            backgroundColor:
                                theme.accent,
                        },
                    ]}
                    onPress={() => {
                        setScanned(false);
                        setBarcodeData('');
                    }}
                >
                    <Text style={styles.buttonText}>
                        Scan Again
                    </Text>
                </TouchableOpacity>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 10,
    },

    subtitle: {
        fontSize: 15,
        marginTop: 8,
        marginBottom: 20,
        textAlign: 'center',
    },

    scannerContainer: {
        width: '100%',
        height: 380,
        borderRadius: 25,
        overflow: 'hidden',
        position: 'relative',
    },

    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    scanBox: {
        width: 240,
        height: 240,
        borderWidth: 3,
        borderColor: '#ffffff',
        borderRadius: 20,
    },

    resultText: {
        fontSize: 15,
        marginTop: 20,
        textAlign: 'center',
    },

    button: {
        marginTop: 20,
        paddingHorizontal: 28,
        paddingVertical: 14,
        borderRadius: 16,
    },

    saveButton: {
        marginTop: 10,
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: 'center',
    },

    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },

    message: {
        fontSize: 16,
        marginBottom: 20,
    },

    formContainer: {
        width: '100%',
        marginTop: 30,
        borderRadius: 20,
        padding: 20,
    },

    formTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    imagePicker: {
        width: '100%',
        height: 220,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        marginBottom: 16,
    },

    productImage: {
        width: '100%',
        height: '100%',
    },

    input: {
        borderWidth: 1,
        borderRadius: 14,
        padding: 14,
        marginBottom: 14,
        fontSize: 16,
    },
});
