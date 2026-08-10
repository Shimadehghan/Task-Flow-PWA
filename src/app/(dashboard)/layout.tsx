import "../globals.css";
import type {Metadata} from 'next';
import {metadata as siteMetadata} from '@/shared/config';
import {QueryProvider, ThemeProvider} from "@/app/providers";

export const metadata: Metadata = siteMetadata

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
        >
          <body className="min-h-screen flex flex-col bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <QueryProvider>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </QueryProvider>
          </body>
        </html>
    );
}
