/** @type {import('next').NextConfig} */
const nextConfig = {
  // Netlify gives CONTEXT (production, deploy-preview…) to the build only. The Shop
  // and Home pages are remade later on the live site (revalidate), and must still
  // know they are on it: see app/seo-launch-policy.mjs. So the build's value is
  // written into the code.
  env: { CONTEXT: process.env.CONTEXT || '' },
      eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
