import { useContext } from 'react';
import { Colors } from '../colors';
import { ThemeContext } from './themeContext';

export function useTheme() {
    const { theme, toggleTheme, } = useContext(ThemeContext);
    const colors = Colors[theme as 'light' | 'dark'];

    return {
        theme,
        toggleTheme,
        colors,
    };
}