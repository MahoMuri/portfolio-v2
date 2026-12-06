import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	cacheComponents: true,
	partialPrefetching: true,
	allowedDevOrigins: ["mahomuri-linux"],
};

export default nextConfig;
