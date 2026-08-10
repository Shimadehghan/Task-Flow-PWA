"use client"
import {useThemeStore} from "@/shared/config/theme-store";

export default function ThemeToggle() {

    const { theme , setTheme } = useThemeStore();

    return(
        <div className={'flex items-center gap-2'}>
            <button
                onClick={() => setTheme('light')}
                className={`rounded-lg px-3 py-2 text-sm cursor-pointer
                ${theme === 'light' 
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-black'
                    : 'bg-slate-100 dark:bg-slate-800'
                }
                `}
            >
                ☀️
            </button>

            <button
                onClick={() => setTheme('dark')}
                className={`rounded-lg px-3 py-2 text-sm cursor-pointer
                ${theme === 'dark'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-black'
                    : 'bg-slate-100 dark:bg-slate-800'
                }
                `}
            >
                🌙
            </button>

            <button
                onClick={() => setTheme('system')}
                className={`rounded-lg px-3 py-2 text-sm cursor-pointer
                ${theme === 'system'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-black'
                    : 'bg-slate-100 dark:bg-slate-800'
                }
                `}
            >
                💻
            </button>

        </div>
    )
}