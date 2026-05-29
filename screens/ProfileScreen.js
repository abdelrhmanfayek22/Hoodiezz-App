import React, { useEffect, useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { supabase } from '../supabase';
import { ThemeContext } from '../context/ThemeContext';
import { LocalizationContext } from '../context/LocalizationContext';

export default function ProfileScreen({ navigation }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        let mounted = true;

        async function loadUser() {
            const { data, error } = await supabase.auth.getSession();
            if (error) {
                console.log('Profile load error', error);
                return;
            }
            if (mounted) {
                setUser(data?.session?.user ?? null);
            }
        }

        loadUser();

        return () => {
            mounted = false;
        };
    }, []);

    const { theme, toggleTheme, isDarkMode } = useContext(ThemeContext);
    const { locale, changeLocale, strings, isRTL } = useContext(LocalizationContext);

    async function handleSignOut() {
        const { error } = await supabase.auth.signOut();
        if (error) {
            Alert.alert('Sign out failed', error.message || JSON.stringify(error));
            return;
        }
        navigation.replace('Login');
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.background, direction: isRTL ? 'rtl' : 'ltr' }]}>            
            <Text style={[styles.title, { color: theme.text }]}>{strings.profile}</Text>

            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>                
                <Text style={[styles.label, { color: theme.textSecondary }]}>{strings.email}</Text>
                <Text style={[styles.value, { color: theme.text }]}>{user?.email ?? 'No user found'}</Text>
            </View>

            <TouchableOpacity style={[styles.secondaryButton, { backgroundColor: theme.accent }]} onPress={() => navigation.navigate('OrderHistory')}>
                <Text style={styles.secondaryButtonText}>{strings.viewOrderHistory}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.secondaryButton, { backgroundColor: theme.accent, marginTop: 12 }]} onPress={() => toggleTheme()}>
                <Text style={styles.secondaryButtonText}>{isDarkMode ? strings.switchToLight : strings.switchToDark}</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.secondaryButton, { backgroundColor: theme.surface, borderColor: theme.border, marginTop: 12 }]}
                onPress={() => changeLocale(typeof locale === 'string' && locale.startsWith('ar') ? 'en' : 'ar')}
            >
                <Text style={[styles.secondaryButtonText, { color: theme.text }]}>{typeof locale === 'string' && locale.startsWith('ar') ? strings.switchToEnglish : strings.switchToArabic}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: theme.accent, marginTop: 20 }]} onPress={handleSignOut}>
                <Text style={styles.buttonText}>{strings.signOut}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 24,
    },
    card: {
        backgroundColor: '#f5f5f5',
        padding: 20,
        borderRadius: 16,
        marginBottom: 24,
    },
    label: {
        fontSize: 16,
        color: '#555',
        marginBottom: 6,
    },
    value: {
        fontSize: 18,
        color: '#111',
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#111',
        padding: 16,
        borderRadius: 14,
        alignItems: 'center',
    },
    secondaryButton: {
        padding: 16,
        borderRadius: 14,
        borderWidth: 1,
        alignItems: 'center',
    },
    secondaryButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
