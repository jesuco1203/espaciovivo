/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "qehmrxrrtestgxvqjjze.supabase.co",
        pathname: "/storage/v1/object/public/products/**",
      },
      { protocol: "https", hostname: "i.imgur.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/images/:path*",
        destination:
          "https://qehmrxrrtestgxvqjjze.supabase.co/storage/v1/object/public/products/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
