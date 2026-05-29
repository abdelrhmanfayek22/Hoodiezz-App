import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ThemeContext } from '../context/ThemeContext';
import { LocalizationContext } from '../context/LocalizationContext';

export default function ProductUploadScreen() {
    const { theme } = useContext(ThemeContext);
    const { strings, isRTL } = useContext(LocalizationContext);
    const [image, setImage] = useState(null);
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');

    const pickImage = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert(strings.permissionRequired);
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: [ImagePicker.MediaType.Images],
            quality: 0.7,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const uploadProduct = () => {
        if (!image || !title || !price) {
            Alert.alert(strings.missingDetails);
            return;
        }

        Alert.alert(strings.uploadProduct, strings.uploadProduct);
        setImage(null);
        setTitle('');
        setPrice('');
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background, direction: isRTL ? 'rtl' : 'ltr' }]}>            
            <Text style={[styles.title, { color: theme.text }]}>{strings.uploadProductImage}</Text>
            <TouchableOpacity style={[styles.uploadBox, { backgroundColor: theme.surface, borderColor: theme.border }]} onPress={pickImage}>
                {image ? (
                    <Image source={{ uri: image }} style={styles.uploadImage} />
                ) : (
                    <Text style={[styles.uploadText, { color: theme.textSecondary }]}>{strings.tapChooseImage}</Text>
                )}
            </TouchableOpacity>
            <TextInput
                style={[styles.input, { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }]}
                placeholder={strings.productTitle}
                placeholderTextColor={theme.textSecondary}
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={[styles.input, { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }]}
                placeholder={strings.priceInEGP}
                placeholderTextColor={theme.textSecondary}
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
            />
            <TouchableOpacity style={[styles.button, { backgroundColor: theme.accent }]} onPress={uploadProduct}>
                <Text style={styles.buttonText}>{strings.uploadProduct}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 18,
    },
    uploadBox: {
        height: 240,
        borderRadius: 18,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        overflow: 'hidden',
    },
    uploadText: {
        fontSize: 16,
    },
    uploadImage: {
        width: '100%',
        height: '100%',
    },
    input: {
        borderRadius: 14,
        padding: 14,
        marginBottom: 14,
        borderWidth: 1,
        fontSize: 16,
    },
    button: {
        padding: 16,
        borderRadius: 14,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});
