import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      // Catch the singular typo: /project/mesh -> /projects/mesh
      { source: "/project/:slug", destination: "/projects/:slug", permanent: true },
      { source: "/project", destination: "/archive", permanent: true },
      // Old resume filename; keep external links working.
      { source: "/resume.pdf", destination: "/Richard_Haar_Resume.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
