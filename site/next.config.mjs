// GitHub Pages serves the site under /reaper-muay-thai; Netlify (reaperhq.com) serves it at the root.
const basePath = process.env.GITHUB_ACTIONS === "true" ? "/reaper-muay-thai" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
