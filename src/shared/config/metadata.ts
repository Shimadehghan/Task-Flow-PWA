import {Metadata} from "next";

export const siteConfig = {
    name: 'TaskFlow PWA',
    description:'TaskFlow is a fast offline-capable task manager built with Next.js, TypeScript, React Query, Zustand, and PWA technologies.',
    url: 'https://taskflow-pwa.vercel.app',
    ogImage: '/og-image.png',
}


export const metadata : Metadata = {
    metadataBase: new URL(siteConfig.url),

    title: {
        default: siteConfig.name,
        template: `%s | ${siteConfig.name}`,
    },

    description: siteConfig.description,

    keywords: [
        'Next.js PWA',
        'Task Manager',
        'React Query',
        'Zustand',
        'Feature Sliced Design',
        'Offline App'
    ],

    authors: [{name : 'Shima Dehghan'}],
    creator: 'Shima Dehghan',

    openGraph: {
        type: 'website',
        title: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        siteName: siteConfig.name,
        images: [
            {
                url: siteConfig.ogImage,
                width: 1200,
                height: 630,
                alt: 'TaskFlow dashboard',
            },
        ],
    },

    twitter: {
        card: 'summary_large_image',
        title: siteConfig.name,
        description: siteConfig.description,
        images: [siteConfig.ogImage],
    },

    manifest: '/manifest.webmanifest',
}