import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  images: {
    localPatterns: [
      {
        pathname: "/**",
      },
      {
        pathname: "/api/media/file/**",
      },
    ],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/api/media/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        pathname: "/api/media/**",
      },
      {
        protocol: "https",
        hostname: "grandriverlabs.com",
        pathname: "/api/media/**",
      },
      {
        protocol: "https",
        hostname: "www.grandriverlabs.com",
        pathname: "/api/media/**",
      },
      {
        protocol: "https",
        hostname: "grandriverlabs.io",
        pathname: "/api/media/**",
      },
      {
        protocol: "https",
        hostname: "www.grandriverlabs.io",
        pathname: "/api/media/**",
      },
      {
        protocol: "https",
        hostname: "t3.storageapi.dev",
      },
      {
        protocol: "https",
        hostname: "storage.railway.app",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/whitelabel", destination: "/white-label", permanent: true },
      {
        source: "/case-studies/38-hvac-brand-sites",
        destination: "/case-studies/multi-brand-home-services-sites",
        permanent: true,
      },
      { source: "/analytics", destination: "/lead-system", permanent: true },
      {
        source: "/lead-qualification",
        destination: "/lead-system",
        permanent: true,
      },
      {
        source: "/wordpress-hosting",
        destination: "/website-hosting",
        permanent: true,
      },
      {
        source: "/marketing-advisory/:slug*",
        destination: "/fractional-marketing-director/:slug*",
        permanent: true,
      },
      {
        source: "/digital-marketing-consultant",
        destination: "/fractional-marketing-director",
        permanent: true,
      },
      {
        source: "/digital-strategy",
        destination: "/fractional-marketing-director",
        permanent: true,
      },
      {
        source: "/custom-software",
        destination: "/automation",
        permanent: true,
      },
      {
        source: "/fractional-digital-department/:slug*",
        destination: "/fractional-marketing-director/:slug*",
        permanent: true,
      },
      {
        source: "/website-strategy",
        destination: "/fractional-marketing-director",
        permanent: true,
      },
      {
        source: "/fractional-digital-team-calculator",
        destination: "/fractional-marketing-director",
        permanent: true,
      },
      {
        source: "/case-studies",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/testimonials",
        destination: "/work",
        permanent: true,
      },
    ];
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      ".cjs": [".cts", ".cjs"],
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
    };

    return webpackConfig;
  },
  turbopack: {
    root: path.resolve(dirname),
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
