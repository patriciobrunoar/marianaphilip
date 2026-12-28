/** @type {import('next').NextConfig} */
const repo = "marianaphilip";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // GitHub Pages project site: https://patriciobrunoar.github.io/marianaphilip/
  // basePath prefixes pages, links, and /_next assets. A matching assetPrefix
  // would double-prefix imported images as /marianaphilip//_next/...
  basePath: `/${repo}`,
};

module.exports = nextConfig;
