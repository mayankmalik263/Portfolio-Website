/** @type {import('next').NextConfig} */
const nextConfig = {
  // MASS became Parakh (Dec 2026): old links to its page go to Parakh.
  async redirects() {
    return [
      { source: "/projects/mass", destination: "/projects/parakh", permanent: true },
      // Writing was removed (Dec 2026): old links to posts go to the home page.
      { source: "/blog/:path*", destination: "/", permanent: false },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        port: "",
        pathname: "/mayankmalik263/**",
      },
    ],
  },
};

export default nextConfig;
