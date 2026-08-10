import {MetadataRoute} from "next";

export default function robots() : MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
        },
        sitemap: 'https://taskflow-pwa.vercel.app/sitemap.xml',
    }
}