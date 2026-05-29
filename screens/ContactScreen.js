import React, { useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Linking,
    Alert,
} from 'react-native';
import { ThemeContext } from '../context/ThemeContext';
import { LocalizationContext } from '../context/LocalizationContext';

export default function ContactScreen() {
    const { theme } = useContext(ThemeContext);
    const { strings, isRTL } = useContext(LocalizationContext);
    const phoneNumber = '01272970117';
    const whatsappNumber = '+201272970117';

    const openWhatsApp = () => {
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hello%20Hoodiezz%20Support`;
        Linking.openURL(whatsappUrl).catch(() => {
            Alert.alert('Error', 'WhatsApp is not installed or could not open.');
        });
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background, direction: isRTL ? 'rtl' : 'ltr' }]}> 
            <View style={[styles.card, { backgroundColor: theme.surface }]}> 
                <Text style={[styles.title, { color: theme.text }]}>{strings.support}</Text>

                <Text style={[styles.info, { color: theme.textSecondary }]}>📧 support@hoodiezz.com</Text>

                <Text style={[styles.info, { color: theme.textSecondary }]}>📱 {phoneNumber}</Text>

                <Text style={[styles.info, { color: theme.textSecondary }]}>📍 Alexandria, Egypt</Text>

                <TouchableOpacity style={[styles.button, { backgroundColor: theme.accent }]} onPress={openWhatsApp}>
                    <Text style={[styles.buttonText, { color: '#fff' }]}>{strings.chatWhatsApp}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0f0f0f',
        padding: 20,
    },

    card: {
        width: '100%',
        backgroundColor: '#1d1d1d',
        borderRadius: 30,
        padding: 30,
        elevation: 10,
    },

    title: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
    },

    info: {
        color: '#ddd',
        fontSize: 18,
        marginBottom: 18,
    },

    button: {
        backgroundColor: '#fff',
        padding: 18,
        borderRadius: 18,
        marginTop: 20,
    },

    buttonText: {
        color: '#111',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 18,
    },
});
