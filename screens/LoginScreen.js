import React, { useEffect, useState, useContext } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';

import { supabase } from '../supabase';
import { LocalizationContext } from '../context/LocalizationContext';

export default function LoginScreen({ navigation }) {
    const { strings, isRTL } = useContext(LocalizationContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSignup, setIsSignup] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);

    useEffect(() => {
        let interval;
        if (resendCooldown > 0) {
            interval = setInterval(() => {
                setResendCooldown((prev) => Math.max(prev - 1, 0));
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [resendCooldown]);

    async function resendConfirmation() {
        const normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail) {
            Alert.alert('Validation', 'Please enter your email to resend confirmation.');
            return;
        }

        if (resendCooldown > 0) {
            Alert.alert('Please wait', `You can retry in ${resendCooldown} second${resendCooldown === 1 ? '' : 's'}.`);
            return;
        }

        setResendLoading(true);
        const { error } = await supabase.auth.resend({
            type: 'signup',
            email: normalizedEmail,
        });
        setResendLoading(false);

        if (error) {
            const message = error.message || JSON.stringify(error);
            if (message.toLowerCase().includes('rate limit')) {
                setResendCooldown(60);
                Alert.alert('Rate limit exceeded', 'Too many resend requests. Please wait 60 seconds and try again.');
                return;
            }

            Alert.alert('Resend failed', message);
            return;
        }

        setResendCooldown(60);
        Alert.alert('Email sent', 'A confirmation email was resent to your inbox.');
    }

    async function handleAuth() {
        if (!email || !password) {
            Alert.alert('Validation', 'Please enter both email and password.');
            return;
        }

        try {
            const normalizedEmail = email.trim().toLowerCase();
            const trimmedPassword = password.trim();
            if (!normalizedEmail || !trimmedPassword) {
                Alert.alert('Validation', 'Please enter both email and password.');
                return;
            }

            if (isSignup) {
                const { data, error } = await supabase.auth.signUp({
                    email: normalizedEmail,
                    password: trimmedPassword,
                });

                if (error) {
                    Alert.alert('Sign up failed', error.message || JSON.stringify(error));
                    return;
                }

                Alert.alert('Success', 'Account created successfully.');
                navigation.replace('Main');
                return;
            }

            const { data, error } = await supabase.auth.signInWithPassword({
                email: normalizedEmail,
                password: trimmedPassword,
            });

            if (error) {
                const message = error.message || JSON.stringify(error);
                const lowerMessage = message.toLowerCase();
                if (lowerMessage.includes('confirm')) {
                    Alert.alert(
                        'Email not confirmed',
                        'Your email is not confirmed yet. Would you like to resend the confirmation email?',
                        [
                            { text: 'Cancel', style: 'cancel' },
                            { text: 'Resend', onPress: resendConfirmation },
                        ]
                    );
                    return;
                }

                if (lowerMessage.includes('invalid login credentials') || lowerMessage.includes('invalid password') || lowerMessage.includes('user not found')) {
                    Alert.alert(
                        'Invalid login credentials',
                        'The email or password is incorrect. Please check your credentials or sign up for a new account.',
                    );
                    return;
                }

                Alert.alert('Login failed', message);
                return;
            }

            if (data?.session) {
                Alert.alert('Success', 'Logged in successfully');
                navigation.replace('Main');
            } else {
                Alert.alert('Login failed', 'Unable to sign in with provided credentials.');
            }
        } catch (caughtError) {
            Alert.alert('Auth error', String(caughtError));
        }
    }

    return (
        <View style={[styles.container, { direction: isRTL ? 'rtl' : 'ltr' }]}>            
            <Text style={styles.title}>{isSignup ? strings.createAccount : strings.welcomeBack}</Text>

            <TextInput
                placeholder={strings.email}
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
            />

            <TextInput
                placeholder={strings.password}
                style={styles.input}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
                autoCorrect={false}
            />

            <TouchableOpacity style={styles.button} onPress={handleAuth}>
                <Text style={styles.buttonText}>{isSignup ? strings.signUp : strings.login}</Text>
            </TouchableOpacity>

            {!isSignup && (
                <TouchableOpacity
                    style={[styles.resendButton, (resendLoading || resendCooldown > 0) && styles.resendButtonDisabled]}
                    onPress={resendConfirmation}
                    disabled={resendLoading || resendCooldown > 0}
                >
                    <Text style={styles.resendText}>
                        {resendLoading
                            ? strings.resending
                            : resendCooldown > 0
                            ? `${strings.resendEmailIn} ${resendCooldown}s`
                            : strings.resendConfirmationEmail}
                    </Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity
                style={styles.switchButton}
                onPress={() => setIsSignup((value) => !value)}
            >
                <Text style={styles.switchText}>
                    {isSignup ? strings.alreadyHaveAccount : strings.dontHaveAccount}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },

    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
    },

    input: {
        backgroundColor: '#eee',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
    },

    button: {
        backgroundColor: '#111',
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
    },

    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },

    resendButton: {
        marginTop: 14,
        alignItems: 'center',
        padding: 14,
        borderRadius: 12,
        backgroundColor: '#444',
    },

    resendButtonDisabled: {
        backgroundColor: '#999',
    },

    resendText: {
        color: '#fff',
        fontSize: 16,
    },

    switchButton: {
        marginTop: 20,
        alignItems: 'center',
    },

    switchText: {
        color: '#111',
        fontSize: 16,
    },
});
