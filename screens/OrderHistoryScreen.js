import React, { useContext } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { OrderHistoryContext } from '../context/OrderHistoryContext';
import { ThemeContext } from '../context/ThemeContext';
import { LocalizationContext } from '../context/LocalizationContext';

export default function OrderHistoryScreen({ navigation }) {
    const { orders } = useContext(OrderHistoryContext);
    const { theme } = useContext(ThemeContext);
    const { strings, isRTL } = useContext(LocalizationContext);

    const renderOrder = ({ item }) => (
        <TouchableOpacity
            style={[styles.orderCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
            onPress={() => navigation.navigate('OrderDetails', { order: item })}
        >
            <View style={styles.orderHeader}>
                <Text style={[styles.orderRef, { color: theme.text }]}>{strings.orderRef}{item.orderRef}</Text>
                <Text style={[styles.orderStatus, { color: theme.accent }]}>{item.status}</Text>
            </View>
            <Text style={[styles.orderDate, { color: theme.textSecondary }]}>
                {new Date(item.timestamp).toLocaleDateString()}
            </Text>
            <Text style={[styles.orderTotal, { color: theme.accent }]}>{item.total} EGP</Text>
            <Text style={[styles.orderItems, { color: theme.textSecondary }]}>
                {item.items?.length || 0} {strings.items}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.background, direction: isRTL ? 'rtl' : 'ltr' }]}>
            <Text style={[styles.title, { color: theme.text }]}>{strings.orderHistory}</Text>
            {orders.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                        {strings.noOrders}
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={orders}
                    renderItem={renderOrder}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 50,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    listContent: {
        paddingBottom: 40,
    },
    orderCard: {
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    orderRef: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    orderStatus: {
        fontSize: 12,
        fontWeight: '600',
    },
    orderDate: {
        fontSize: 14,
        marginBottom: 8,
    },
    orderTotal: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    orderItems: {
        fontSize: 12,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        textAlign: 'center',
    },
});
