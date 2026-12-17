
import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { blogs } from "@/lib/blogs";

const BASE_URL = "https://ghspca.org";

const staticPaths = [
  "/",
  "/about",
  "/hospital",
  "/impact",
  "/causes",
  "/gallery",
  "/blog",
  "/donate",
  "/contact",
  "/privacy",
  "/terms",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = [
          ...new Set([
            ...staticPaths,
            ...blogs.map(
              ({ slug }) => `/blog/${encodeURIComponent(slug)}`
            ),
          ]),
        ];

        const urls = paths
          .map(
            (path) => `  <url>
    <loc>${BASE_URL}${path}</loc>
  </url>`
          )
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
