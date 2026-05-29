import React, { useContext, useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
} from 'react-native';
import { supabase } from '../supabase';
import { CartContext } from '../context/CartContext';
import { OrderHistoryContext } from '../context/OrderHistoryContext';
import { NetworkContext } from '../context/NetworkContext';
import { ThemeContext } from '../context/ThemeContext';
import { scheduleOrderNotification } from '../services/NotificationService';

export default function DeliveryScreen({ navigation }) {
    const { cart = [], clearCart } = useContext(CartContext) ?? {};
    const { addOrder } = useContext(OrderHistoryContext) ?? {};
    const { isConnected } = useContext(NetworkContext) ?? {};
    const { theme } = useContext(ThemeContext) ?? {};
    const [step, setStep] = useState(1);
    const [deliveryName, setDeliveryName] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [phone, setPhone] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Cash On Delivery');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [instaPayPhone, setInstaPayPhone] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [userEmail, setUserEmail] = useState('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const orderRef = `TB${Math.floor(100000 + Math.random() * 900000)}`;

    useEffect(() => {
        async function loadUser() {
            const { data } = await supabase.auth.getSession();
            setUserEmail(data?.session?.user?.email ?? '');
        }

        loadUser();
    }, []);

    function formatCardNumber(value) {
        return value.replace(/[^0-9]/g, '').slice(0, 16);
    }

    function validateStepOne() {
        if (!deliveryName || !address || !city || !postalCode || !phone) {
            Alert.alert('Missing information', 'Please complete all delivery fields.');
            return false;
        }
        return true;
    }

    function validateStepTwo() {
        if (!paymentMethod) {
            Alert.alert('Payment method', 'Please select a payment method.');
            return false;
        }

        if (paymentMethod === 'Visa') {
            if (cardNumber.length < 12 || expiry.length < 5 || cvv.length < 3) {
                Alert.alert('Payment details', 'Please enter valid card payment details.');
                return false;
            }
        }

        if (paymentMethod === 'InstaPay') {
            if (instaPayPhone.length < 10) {
                Alert.alert('Payment details', 'Please enter a valid InstaPay phone number.');
                return false;
            }
        }

        return true;
    }

    async function submitOrder() {
        if (!cart.length) {
            Alert.alert('Cart empty', 'Add items to your cart before placing an order.');
            return;
        }

        setSubmitting(true);

        const orderPayload = {
            order_ref: orderRef,
            user_email: userEmail,
            delivery_name: deliveryName,
            address,
            city,
            postal_code: postalCode,
            phone,
            payment_method: paymentMethod,
            card_last4: paymentMethod === 'Visa' ? cardNumber.slice(-4) : null,
            instapay_phone: paymentMethod === 'InstaPay' ? instaPayPhone : null,
            total,
            items: cart.map((item) => ({ id: item.id, title: item.title, price: item.price })),
            status: isConnected ? 'Pending' : 'Offline queued',
            eta: isConnected ? '30-45 min' : 'Queued',
            offline: !isConnected,
        };

        let fallback = false;
        try {
            const { data, error } = await supabase.from('orders').insert([orderPayload]).select();
            if (error) {
                const lower = (error.message || '').toLowerCase();
                if (lower.includes('relation') || lower.includes('table') || lower.includes('not found') || lower.includes('orders')) {
                    fallback = true;
                } else {
                    throw error;
                }
            } else if (data?.[0]?.order_ref) {
                orderPayload.order_ref = data[0].order_ref;
            }
        } catch (error) {
            fallback = true;
        }

        if (!isConnected) {
            Alert.alert('Offline order', 'Your order will be saved locally and processed when your connection returns.');
            fallback = true;
        }

        setSubmitting(false);
        addOrder?.({
            ...orderPayload,
            items: orderPayload.items,
            timestamp: Date.now(),
        });
        scheduleOrderNotification(orderPayload.order_ref).catch(() => {});
        clearCart?.();
        navigation.navigate('OrderConfirmation', {
            order: {
                ...orderPayload,
                items: cart,
            },
            orderRef: orderPayload.order_ref,
            total,
            paymentMethod,
            address,
            city,
            postalCode,
            deliveryName,
            phone,
            items: cart,
            fallback,
        });
    }

    function handleNext() {
        if (step === 1 && validateStepOne()) {
            setStep(2);
            return;
        }
        if (step === 2 && validateStepTwo()) {
            setStep(3);
            return;
        }
        if (step === 3) {
            submitOrder();
        }
    }

    function handleBack() {
        if (step > 1) {
            setStep(step - 1);
        } else {
            navigation.goBack();
        }
    }

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]} keyboardShouldPersistTaps="handled">
            <Text style={[styles.title, { color: theme.text }]}>Checkout</Text>
            <Text style={[styles.stepText, { color: theme.textSecondary }]}>Step {step} of 3</Text>

            {step === 1 && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Delivery details</Text>
                    <TextInput
                        placeholder="Full name"
                        style={styles.input}
                        value={deliveryName}
                        onChangeText={setDeliveryName}
                    />
                    <TextInput
                        placeholder="Delivery address"
                        style={styles.input}
                        value={address}
                        onChangeText={setAddress}
                    />
                    <TextInput
                        placeholder="City"
                        style={styles.input}
                        value={city}
                        onChangeText={setCity}
                    />
                    <TextInput
                        placeholder="Postal code"
                        style={styles.input}
                        value={postalCode}
                        onChangeText={setPostalCode}
                        keyboardType="number-pad"
                    />
                    <TextInput
                        placeholder="Phone number"
                        style={styles.input}
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                    />
                </View>
            )}

            {step === 2 && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Payment method</Text>
                    {['Visa', 'InstaPay', 'Cash On Delivery'].map((method) => (
                        <TouchableOpacity
                            key={method}
                            style={[styles.option, paymentMethod === method && styles.optionSelected]}
                            onPress={() => setPaymentMethod(method)}
                        >
                            <Text style={styles.optionText}>{method}</Text>
                        </TouchableOpacity>
                    ))}

                    {paymentMethod === 'Visa' && (
                        <>
                            <TextInput
                                placeholder="Card number"
                                style={styles.input}
                                value={cardNumber}
                                keyboardType="number-pad"
                                onChangeText={(value) => setCardNumber(formatCardNumber(value))}
                            />
                            <View style={styles.cardRow}>
                                <TextInput
                                    placeholder="MM/YY"
                                    style={[styles.input, styles.cardInput]}
                                    value={expiry}
                                    onChangeText={(value) => setExpiry(value.replace(/[^0-9/]/g, '').slice(0, 5))}
                                />
                                <TextInput
                                    placeholder="CVV"
                                    style={[styles.input, styles.cardInput]}
                                    value={cvv}
                                    keyboardType="number-pad"
                                    onChangeText={(value) => setCvv(value.replace(/[^0-9]/g, '').slice(0, 4))}
                                    secureTextEntry
                                />
                            </View>
                        </>
                    )}

                    {paymentMethod === 'InstaPay' && (
                        <TextInput
                            placeholder="InstaPay phone number (10+ digits)"
                            style={styles.input}
                            value={instaPayPhone}
                            keyboardType="phone-pad"
                            onChangeText={setInstaPayPhone}
                        />
                    )}
                </View>
            )}

            {step === 3 && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Review your order</Text>
                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryTitle}>Delivery</Text>
                        <Text style={styles.summaryText}>{deliveryName}</Text>
                        <Text style={styles.summaryText}>{address}</Text>
                        <Text style={styles.summaryText}>{city} {postalCode}</Text>
                        <Text style={styles.summaryText}>Phone: {phone}</Text>
                    </View>

                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryTitle}>Payment</Text>
                        <Text style={styles.summaryText}>{paymentMethod}</Text>
                    </View>

                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryTitle}>Items</Text>
                        {cart.map((item, index) => (
                            <View key={`${item.id}-${index}`} style={styles.itemRow}>
                                <Text style={styles.itemTitle}>{item.title}</Text>
                                <Text style={styles.itemPrice}>{item.price} EGP</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryTitle}>Total</Text>
                        <Text style={styles.totalText}>{total} EGP</Text>
                        <Text style={styles.noteText}>Estimated delivery: 25 - 40 min</Text>
                    </View>
                </View>
            )}

            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <Text style={styles.backText}>{step === 1 ? 'Back' : 'Previous'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.confirmButton} onPress={handleNext} disabled={submitting}>
                    <Text style={styles.confirmText}>
                        {step === 3 ? (submitting ? 'Placing order...' : 'Place my order') : 'Next'}
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    stepText: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    input: {
        backgroundColor: '#f2f2f2',
        padding: 16,
        borderRadius: 14,
        marginBottom: 12,
        fontSize: 16,
    },
    cardRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cardInput: {
        flex: 1,
        marginRight: 10,
    },
    option: {
        backgroundColor: '#111',
        padding: 16,
        borderRadius: 14,
        marginBottom: 12,
    },
    optionSelected: {
        backgroundColor: '#0a84ff',
    },
    optionText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    summaryCard: {
        backgroundColor: '#f9f9f9',
        padding: 16,
        borderRadius: 14,
        marginBottom: 16,
    },
    summaryTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    summaryText: {
        fontSize: 16,
        marginBottom: 6,
    },
    totalText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 6,
    },
    noteText: {
        fontSize: 14,
        color: '#555',
        marginTop: 10,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    itemTitle: {
        fontSize: 16,
        flex: 1,
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: '600',
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backButton: {
        flex: 1,
        marginRight: 10,
        padding: 16,
        borderRadius: 14,
        backgroundColor: '#ccc',
        alignItems: 'center',
    },
    backText: {
        fontSize: 16,
        fontWeight: '600',
    },
    confirmButton: {
        flex: 1,
        padding: 16,
        borderRadius: 14,
        backgroundColor: '#111',
        alignItems: 'center',
    },
    confirmText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
