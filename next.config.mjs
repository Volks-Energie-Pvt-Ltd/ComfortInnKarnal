/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async rewrites() {
    return [
      { source: '/index.php', destination: '/' },
      { source: '/hotels.php', destination: '/' },
      { source: '/hotel-rooms.php', destination: '/hotel-rooms' },
      { source: '/rooms.php', destination: '/hotel-rooms' },
      { source: '/restaurants.php', destination: '/restaurants' },
      { source: '/restaurants-in-karnal.php', destination: '/restaurants' },
      { source: '/banquet-halls.php', destination: '/banquet-halls' },
      { source: '/banquet-halls-karnal.php', destination: '/banquet-halls' },
      { source: '/hotel-offers.php', destination: '/hotel-offers' },
      { source: '/blog.php', destination: '/blog' },
      { source: '/contact.php', destination: '/contact' },
      { source: '/sendemail.php', destination: '/api/sendemail' },
    ];
  },
};

export default nextConfig;
