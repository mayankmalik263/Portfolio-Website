/** @type {import('next').NextConfig} */
const nextConfig = {
  // MASS became Parakh (Dec 2026): old links to its page go to Parakh.
  async redirects() {
    return [
      // The main address since 25 Dec 2026. Google must still find its tag at the old address, and an open old page can still use the API.
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "mayankmalik.vercel.app" }],
        missing: [{ type: "header", key: "user-agent", value: ".*Google-Site-Verification.*" }],
        destination: "https://mayankmalik.is-a.dev/:path",
        permanent: true,
      },
      { source: "/projects/mass", destination: "/projects/parakh", permanent: true },
      // Three resumes since Dec 2026: the old address opens the pop-up.
      { source: "/resume.pdf", destination: "/#resume", permanent: false },
      // Writing was removed (Dec 2026): old links to posts go to the home page.
      { source: "/blog/:path*", destination: "/", permanent: false },
    ];
  },
  images: {
    // Keep a resized picture for 31 days. A changed picture needs a new file name.
    minimumCacheTTL: 2678400,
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
