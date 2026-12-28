import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  async redirects() {
    return [
      {
        source: "/work/building-once-ui-a-customizable-design-system",
        destination: "/work/ai-outing-planner",
        permanent: true,
      },
      {
        source: "/work/simple-portfolio-builder",
        destination: "/work/ecommerce-platform",
        permanent: true,
      },
    ];
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default withMDX(nextConfig);
