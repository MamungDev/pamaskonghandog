import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { pine: "#163a32", evergreen: "#102d27", champagne: "#e7c98b", parchment: "#f6f0e5" }, fontFamily: { display: ["Georgia", "serif"] } } },
  plugins: [],
};
export default config;
