import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/skills", destination: "/#skills", permanent: false },
      { source: "/experience", destination: "/#experience", permanent: false },
      { source: "/education", destination: "/#education", permanent: false },
      { source: "/certifications", destination: "/#certifications", permanent: false },
      { source: "/achievements", destination: "/#certifications", permanent: false },
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/projects/:slug", destination: "/#projects", permanent: false },
      { source: "/github", destination: "/#github", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/resume", destination: "/#about", permanent: false },
      { source: "/blog", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
