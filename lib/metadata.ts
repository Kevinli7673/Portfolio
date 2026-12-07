import type { Metadata } from "next";

export function portfolioMetadata(path: string, title: string, description: string): Metadata {
    return {
        metadataBase: new URL("https://kevli.dev"),
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            url: path,
            siteName: "Kevin Li",
            title,
            description,
            images: [{ url: "/opengraph-image" }],
            locale: "en_US",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [{ url: "/opengraph-image", alt: "Kevin Li — Software Engineer. CS @ UCF." }],
        },
        icons: { icon: "/campfire.gif" },
    };
}
