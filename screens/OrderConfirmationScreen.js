import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { ThemeContext } from '../context/ThemeContext';
import { LocalizationContext } from '../context/LocalizationContext';

export default function OrderConfirmationScreen({ route, navigation }) {
    const { strings, currencySymbol } = useContext(LocalizationContext);
    const theme = useContext(ThemeContext);
    const {
        order,
        orderRef,
        total,
        paymentMethod,
        address,
        city,
        postalCode,
        deliveryName,
        phone,
        items = [],
        fallback,
    } = route.params || {};

    const orderData = order || {
        orderRef,
        total,
        paymentMethod,
        address,
        city,
        postalCode,
        deliveryName,
        phone,
        items,
        fallback,
    };

    async function exportReceipt() {
        try {
            const html = `
                <html>
                <body style="font-family: Arial, sans-serif; padding: 24px; color: #222;">
                <h1>Hoodiezz Order Receipt</h1>
                <p><strong>Order Ref:</strong> ${orderRef}</p>
                <p><strong>Delivery:</strong> ${deliveryName}</p>
                <p>${address}</p>
                <p>${city} ${postalCode}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>${strings.payment}:</strong> ${paymentMethod}</p>
                <p><strong>${strings.total}:</strong> ${total} ${currencySymbol}</p>
                <h2>${strings.orderItemsTitle}</h2>
                <ul>
                ${items
                    .map(
                        (item) => `<li>${item.title} - ${item.price} EGP</li>`
                    )
                    .join('')}
                </ul>
                </body>
                </html>`;

            const { uri } = await Print.printToFileAsync({ html });
            await Sharing.shareAsync(uri, {
                mimeType: 'application/pdf',
                dialogTitle: 'Share order receipt',
            });
        } catch (error) {
            Alert.alert(strings.receiptExportFailed, strings.tryAgainLater);
        }
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}> 
            <Text style={[styles.title, { color: theme.text }]}>{strings.orderConfirmed}</Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>{strings.orderRef}{orderData.orderRef}</Text>
            <Text style={[styles.statusText, { color: theme.textSecondary }]}>{strings.orderPreparing}</Text>

            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
                <Text style={[styles.cardTitle, { color: theme.text }]}>{strings.deliveryTo}</Text>
                <Text style={[styles.cardText, { color: theme.textSecondary }]}>{orderData.deliveryName}</Text>
                <Text style={[styles.cardText, { color: theme.textSecondary }]}>{orderData.address}</Text>
                <Text style={[styles.cardText, { color: theme.textSecondary }]}>{orderData.city} {orderData.postalCode}</Text>
                <Text style={[styles.cardText, { color: theme.textSecondary }]}>Phone: {orderData.phone}</Text>
            </View>

            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
                <Text style={[styles.cardTitle, { color: theme.text }]}>{strings.payment}</Text>
                <Text style={[styles.cardText, { color: theme.textSecondary }]}>{orderData.paymentMethod}</Text>
                <Text style={[styles.cardText, { color: theme.textSecondary }]}>{strings.total}: {orderData.total} {currencySymbol}</Text>
            </View>

            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
                <Text style={[styles.cardTitle, { color: theme.text }]}>{strings.orderItemsTitle}</Text>
                <FlatList
                    data={orderData.items}
                    keyExtractor={(item, index) => `${item.id}-${index}`}
                    renderItem={({ item }) => (
                        <View style={styles.itemRow}>
                            <Text style={styles.itemTitle}>{item.title}</Text>
                            <Text style={styles.itemPrice}>{item.price} EGP</Text>
                        </View>
                    )}
                />
            </View>

            <Text style={[styles.noteText, { color: theme.textSecondary }]}> 
                {orderData.fallback
                    ? strings.orderFallbackNote
                    : strings.orderSuccess}
            </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => exportReceipt()}
            >
                <Text style={styles.buttonText}>{strings.exportReceipt}</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, { backgroundColor: theme.buttonBackground, marginTop: 12 }]}
                onPress={() => navigation.navigate('Main', { screen: 'Home' })}
            >
                <Text style={styles.buttonText}>{strings.backToHome}</Text>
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
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 18,
    },
    statusText: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 20,
    },
    card: {
        backgroundColor: '#f5f5f5',
        borderRadius: 16,
        padding: 18,
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    cardText: {
        fontSize: 16,
        marginBottom: 6,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 6,
    },
    itemTitle: {
        fontSize: 16,
        flex: 1,
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    noteText: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#111',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
