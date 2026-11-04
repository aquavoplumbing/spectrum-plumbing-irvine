/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.spectrumplumbingirvine.com",
          },
        ],
        destination: "https://spectrumplumbingirvine.com/:path*",
        permanent: true,
      },
      {
        source: "/editorial-standards",
        destination: "/editorial-policy/",
        permanent: true,
      },
      {
        source: "/editorial-standards/",
        destination: "/editorial-policy/",
        permanent: true,
      },
      // 301 Redirects for retired/nested service area sub-paths to resolve 404s
      {
        source: "/service-areas/woodbridge-\\(stonecreek\\)",
        destination: "/service-areas/woodbridge/",
        permanent: true,
      },
      {
        source: "/service-areas/woodbridge-\\(stonecreek\\)/",
        destination: "/service-areas/woodbridge/",
        permanent: true,
      },
      {
        source: "/service-areas/woodbridge-\\(south-lake\\)",
        destination: "/service-areas/woodbridge/",
        permanent: true,
      },
      {
        source: "/service-areas/woodbridge-\\(south-lake\\)/",
        destination: "/service-areas/woodbridge/",
        permanent: true,
      },
      {
        source: "/service-areas/woodbridge-\\(north-lake\\)",
        destination: "/service-areas/woodbridge/",
        permanent: true,
      },
      {
        source: "/service-areas/woodbridge-\\(north-lake\\)/",
        destination: "/service-areas/woodbridge/",
        permanent: true,
      },
      {
        source: "/service-areas/woodbridge-\\(:sub\\)",
        destination: "/service-areas/woodbridge/",
        permanent: true,
      },
      {
        source: "/service-areas/woodbridge-\\(:sub\\)/",
        destination: "/service-areas/woodbridge/",
        permanent: true,
      },
      {
        source: "/service-areas/alton-business-corridor",
        destination: "/service-areas/",
        permanent: true,
      },
      {
        source: "/service-areas/alton-business-corridor/",
        destination: "/service-areas/",
        permanent: true,
      },
      {
        source: "/service-areas/westpark-hoa",
        destination: "/service-areas/westpark/",
        permanent: true,
      },
      {
        source: "/service-areas/westpark-hoa/",
        destination: "/service-areas/westpark/",
        permanent: true,
      },
      {
        source: "/service-areas/irvine-spectrum",
        destination: "/service-areas/",
        permanent: true,
      },
      {
        source: "/service-areas/irvine-spectrum/",
        destination: "/service-areas/",
        permanent: true,
      },
      {
        source: "/service-areas/irvine-spectrum-business-park",
        destination: "/service-areas/",
        permanent: true,
      },
      {
        source: "/service-areas/irvine-spectrum-business-park/",
        destination: "/service-areas/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
