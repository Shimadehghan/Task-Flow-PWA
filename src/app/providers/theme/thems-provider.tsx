"use client"
import React, {useLayoutEffect} from "react";
import {useThemeStore} from "@/shared/config/theme-store";

export default function ThemeProvider({children} : {children : React.ReactNode}){

    const { theme } = useThemeStore();

    useLayoutEffect(() => {
        const root = document.documentElement;

        const systemDark = window.matchMedia(
            '(prefers-color-scheme: dark)'
        ).matches;

        const isDark = theme === 'dark' || (theme === 'system' && systemDark);

        root.classList.toggle('dark' ,isDark);
    }, [theme]);

    return <>{children}</>
}