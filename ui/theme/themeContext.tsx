import React, { createContext, useContext } from "react";
import { useColorScheme } from "react-native";
import { themeColors } from "./colors";

type Theme = {
    colors: typeof themeColors;
};

const ThemeContext = createContext<Theme>({
    colors: themeColors
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const colorScheme = useColorScheme();
    const colors = themeColors;

    return (
        <ThemeContext.Provider value={{ colors }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);