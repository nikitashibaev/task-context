import { ReactElement, createContext, useContext } from 'react';

type Theme = 'light' | 'dark';

const ThemeContext = createContext<Theme | undefined>(undefined);

export function ThemeProvider(props: { theme: Theme; children: ReactElement }) {
    const { theme, children } = props;
    return (
        <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
    );
}

export function useTheme(): Theme {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error();
    }
    return context;
}
