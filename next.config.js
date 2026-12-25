const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(preview ? { assetPrefix: "." } : {}),
};

module.exports = nextConfig;
