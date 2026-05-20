/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: "/mimo-orchestrator",
  assetPrefix: "/mimo-orchestrator",
};

module.exports = nextConfig;
