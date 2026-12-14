import type { Metadata } from "next";

export const previewSize = { width: 1200, height: 630 };
const preview = {
    url: "/opengraph-image",
    alt: "Kevin Li — Software Engineer. CS @ UCF.",
};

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
            images: [{ ...preview, ...previewSize, type: "image/png" }],
            locale: "en_US",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [preview],
        },
        icons: {
            icon: [
                { url: "/airmail.png", type: "image/png", sizes: "96x96" },
                { url: "/airmail.svg", type: "image/svg+xml", sizes: "any" },
            ],
        },
    };
}
