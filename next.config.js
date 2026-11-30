/** @type {import('next').NextConfig} */
const nextConfig = {
    // Lets src/app/global-not-found.tsx serve unmatched URLs. The site and the
    // Studio have separate root layouts, so there's no single layout for a 404.
    experimental: {
        globalNotFound: true,
    },
    images: {
        remotePatterns: [
          {
            protocol: "https",
            hostname: "cdn.sanity.io",
            port: "",
          },
        ],
      },
}

module.exports = nextConfig
