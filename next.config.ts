import type { NextConfig } from "next";

// Short links from the marketing site to the apps. Temporary (307) so the
// targets can change without browsers caching the old one.
const DJ_APP = "https://dj.spinlivepro.com";
const FAN_APP = "https://app.spinlivepro.com";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/dj", destination: DJ_APP, permanent: false },
      { source: "/dj/:path*", destination: `${DJ_APP}/:path*`, permanent: false },
      { source: "/app", destination: FAN_APP, permanent: false },
      { source: "/app/:path*", destination: `${FAN_APP}/:path*`, permanent: false },
    ];
  },
};

export default nextConfig;
