const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // SOS-018: the old Portuguese URLs were live and linked; send them on permanently (308) so
  // search engines move their signals to the new address instead of seeing a 404. Runs before the
  // next-intl middleware, which would otherwise answer with a temporary redirect.
  async redirects() {
    return [
      { source: "/contact", destination: "/contato", permanent: true },
      { source: "/about", destination: "/sobre", permanent: true },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
