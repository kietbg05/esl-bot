import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? process.env.NEXT_PUBLIC_BASE_PATH || "" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isGithubPages
    ? {
        assetPrefix: basePath,
        basePath,
        images: {
          unoptimized: true
        },
        output: "export",
        trailingSlash: true
      }
    : {}),
  outputFileTracingRoot: __dirname,
  reactStrictMode: true
};

export default nextConfig;
