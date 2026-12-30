import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
interface ThemeProviderType{
    isDarkTheme: boolean;
    setIsDarkTheme: Dispatch<SetStateAction<boolean>>
};

interface ThemeProviderProps{
    children: ReactNode;
};

const ThemeContext = createContext<ThemeProviderType | undefined>(undefined)
export function ThemeProvider({children}: ThemeProviderProps){
    const [isDarkTheme, setIsDarkTheme] = useState(() => localStorage.getItem('theme') === 'dark')
    
    useEffect(() => {
        if (isDarkTheme) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkTheme]);

    return(
        <ThemeContext.Provider value={{isDarkTheme, setIsDarkTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() : ThemeProviderType{
    const context = useContext(ThemeContext);
    if(context === undefined)
        throw new Error('Dont call useTheme outside of a <ThemeProvider>');
    
    return context;
}