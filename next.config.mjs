/** @type {import('next').NextConfig} */
export default { poweredByHeader: false, headers: async () => [{ source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }] };
