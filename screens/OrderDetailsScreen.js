import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';

export default function OrderDetailsScreen({ route }) {
    const { order } = route.params || {};
    const { theme } = useContext(ThemeContext);

    if (!order) {
        return (
            <View style={[styles.container, { backgroundColor: theme.background }]}>
                <Text style={[styles.heading, { color: theme.text }]}>Order details unavailable.</Text>
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>            
            <Text style={[styles.heading, { color: theme.text }]}>Order #{order.orderRef}</Text>
            <Text style={[styles.subheading, { color: theme.textSecondary }]}>{order.status}</Text>
            <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>                
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Customer</Text>
                <Text style={[styles.sectionText, { color: theme.textSecondary }]}>{order.deliveryName}</Text>
                <Text style={[styles.sectionText, { color: theme.textSecondary }]}>{order.phone}</Text>
            </View>

            <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>                
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Delivery</Text>
                <Text style={[styles.sectionText, { color: theme.textSecondary }]}>{order.address}</Text>
                <Text style={[styles.sectionText, { color: theme.textSecondary }]}>{order.city} {order.postalCode}</Text>
            </View>

            <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>                
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Payment</Text>
                <Text style={[styles.sectionText, { color: theme.textSecondary }]}>{order.paymentMethod}</Text>
                {order.instaPayPhone ? <Text style={[styles.sectionText, { color: theme.textSecondary }]}>InstaPay: {order.instaPayPhone}</Text> : null}
                <Text style={[styles.sectionText, { color: theme.textSecondary }]}>Total: {order.total} EGP</Text>
            </View>

            <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>                
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Items</Text>
                <FlatList
                    data={order.items || []}
                    keyExtractor={(item, index) => `${item.id}-${index}`}
                    renderItem={({ item }) => (
                        <View style={styles.itemRow}>
                            <Text style={[styles.itemText, { color: theme.text }]}>{item.title}</Text>
                            <Text style={[styles.itemText, { color: theme.accent }]}>{item.price} EGP</Text>
                        </View>
                    )}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    heading: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subheading: {
        fontSize: 16,
        marginBottom: 20,
    },
    section: {
        borderWidth: 1,
        borderRadius: 18,
        padding: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 8,
    },
    sectionText: {
        fontSize: 14,
        marginBottom: 4,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    itemText: {
        fontSize: 14,
    },
});
