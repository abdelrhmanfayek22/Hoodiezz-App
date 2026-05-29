import React, { createContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ThemeContext = createContext();
const STORAGE_KEY = '@hoodiezz_theme_mode';

export function ThemeProvider({ children }) {
    const systemTheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(systemTheme === 'dark');

    useEffect(() => {
        const loadTheme = async () => {
            try {
                const value = await AsyncStorage.getItem(STORAGE_KEY);
                if (value !== null) {
                    setIsDarkMode(value === 'dark');
                } else {
                    setIsDarkMode(systemTheme === 'dark');
                }
            } catch {
                setIsDarkMode(systemTheme === 'dark');
            }
        };
        loadTheme();
    }, [systemTheme]);

    useEffect(() => {
        AsyncStorage.setItem(STORAGE_KEY, isDarkMode ? 'dark' : 'light').catch(() => {});
    }, [isDarkMode]);

    const toggleTheme = () => {
        setIsDarkMode((value) => !value);
    };

    const theme = isDarkMode ? {
        background: '#0f0f0f',
        surface: '#1d1d1d',
        text: '#fff',
        textSecondary: '#aaa',
        border: '#333',
        accent: '#d10000',
        success: '#00ff99',
        buttonBackground: '#d10000',
    } : {
        background: '#fff',
        surface: '#f5f5f5',
        text: '#111',
        textSecondary: '#555',
        border: '#eee',
        accent: '#d10000',
        success: '#00aa55',
        buttonBackground: '#d10000',
    };

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme, theme }}>
            {children}
        </ThemeContext.Provider>
    );
}
