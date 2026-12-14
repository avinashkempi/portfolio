import type { NextConfig } from "next";
const basePath = process.env.GITHUB_ACTIONS === "true" ? "/portfolio" : "";
const config: NextConfig = {
  devIndicators: false,
  output: "export",
  trailingSlash: true,
  basePath,
};
export default config;
