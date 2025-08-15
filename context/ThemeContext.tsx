import React, { createContext, useState, useContext, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import Colors from '@/constants/Colors';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  colors: typeof Colors.light;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'system',
  colors: Colors.light,
  setTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('system');
  const colorScheme = useColorScheme();

  const effectiveTheme = theme === 'system' ? colorScheme || 'light' : theme;
  const colors = effectiveTheme === 'dark' ? Colors.dark : Colors.light;

  useEffect(() => {
    // Any theme-related side effects can go here
  }, [effectiveTheme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        colors,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};