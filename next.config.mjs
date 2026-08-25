/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'standalone',
	trailingSlash: true,
	reactStrictMode: false,
	eslint: {
    ignoreDuringBuilds: true,
  },
	experimental: {
		serverActions: {
			verifyDomain: false,
			// allowedOrigins: [
			// 	'backoffice.grupocoril.com',
			// 	'backoffice.grupocoril.com:443',
			// ],
		},
	},
	// DEV ONLY: solo tiene efecto si NEXT_PUBLIC_API_URL apunta al propio Next
	// (ver .env) — permite probar contra un back-office-ordenes-backend local
	// en el puerto 8064 sin depender del gateway corporativo.
	/*async rewrites() {
		return [
			{
				source: '/ordenes/:path*',
				destination: 'http://localhost:8064/ordenes/:path*',
			},
			{
				source: '/:path*',
				destination: 'https://backoffice-gateway-corp.grupocoril.pe/:path*',
			},
		];
	},*/
};

export default nextConfig;