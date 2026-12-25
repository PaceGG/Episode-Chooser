// next.config.ts
import os from "os";
import type { NextConfig } from "next";

function getLocalNetworkIps(): string[] {
  const interfaces = os.networkInterfaces();
  const ips: string[] = [];

  for (const entries of Object.values(interfaces)) {
    for (const net of entries ?? []) {
      if (net.family === "IPv4" && !net.internal) {
        ips.push(net.address);
      }
    }
  }

  return ips;
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath:
    process.env.NEXT_PUBLIC_BASE_PATH ??
    (process.env.NODE_ENV === "production" ? "/Episode-Chooser/stopwatch-next" : ""),
  compiler: {
    styledComponents: true,
  },
  allowedDevOrigins: getLocalNetworkIps(),
};

export default nextConfig;
