import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig = {
  reactStrictMode: false,
  images: {
    loader: "custom" as const,
    loaderFile: "./src/lib/cloudinary-loader.ts",
  },
};

export default withNextIntl(nextConfig);
