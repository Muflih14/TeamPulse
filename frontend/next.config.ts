import type { NextConfig } from "next";

const backendOrigin = process.env.BACKEND_ORIGIN ?? "http://localhost:4000";

const nextConfig: NextConfig = {
  // cacheComponents/partialPrefetching keep routes in React <Activity>.
  // That preserves client state across navigations — including loading:true
  // after an aborted in-flight fetch — so CRUD screens stayed on "Loading…".
  // Re-enable only after data fetching adopts Cache Components (Suspense/`use`).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  sassOptions: {
    includePaths: ["./src/styles"],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendOrigin}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
