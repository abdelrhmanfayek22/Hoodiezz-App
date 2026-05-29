import * as Notifications from 'expo-notifications';

export async function registerForPushNotificationsAsync() {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }
    return finalStatus === 'granted';
}

export async function scheduleOrderNotification(orderRef) {
    await Notifications.scheduleNotificationAsync({
        content: {
            title: 'Order confirmed',
            body: `Your Hoodiezz order ${orderRef} is on the way.`,
            data: { orderRef },
        },
        trigger: { seconds: 2 },
    });
}
