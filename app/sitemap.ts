import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    return ["/", "/projects", "/experience"].map(path => ({ url: new URL(path, "https://kevli.dev").href }));
}
