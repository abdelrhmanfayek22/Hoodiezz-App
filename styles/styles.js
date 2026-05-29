import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    text: {
        fontSize: 16,
        marginBottom: 10,
    },

    image: {
        width: 200,
        height: 200,
        marginBottom: 20,
    },

    button: {
        backgroundColor: '#007BFF',
        padding: 10,
        marginTop: 10,
        borderRadius: 5,
    },

    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
});