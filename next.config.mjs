/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        has: [{ type: 'header', key: 'accept-language', value: 'zh.*' }],
        destination: '/zh',
        permanent: false,
      },
      { source: '/', destination: '/en', permanent: false },
    ];
  },
};

export default nextConfig;
