import "@homepage/env/web";
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * PostHog is proxied through the same origin (`/a/*` → `us.i.posthog.com`),
 * so `'self'` covers its ingestion and asset requests. The explicit hosts are
 * kept so a direct connection also works if `api_host` is ever pointed at them.
 */
const contentSecurityPolicy = [
	"default-src 'self'",
	[
		"script-src 'self' 'unsafe-inline'",
		isDev ? "'unsafe-eval'" : "",
		"https://us-assets.i.posthog.com",
		"https://va.vercel-scripts.com",
	]
		.filter(Boolean)
		.join(" "),
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' data: blob: https:",
	"font-src 'self' data:",
	[
		"connect-src 'self'",
		"https://github-contributions-api.jogruber.de",
		"https://us.i.posthog.com",
		"https://us.posthog.com",
		"https://app.posthog.com",
		"https://*.supabase.co",
		"https://va.vercel-scripts.com",
		"https://vitals.vercel-insights.com",
		isDev ? "ws: wss:" : "",
	]
		.filter(Boolean)
		.join(" "),
	"media-src 'self' data: blob: https:",
	"worker-src 'self' blob:",
	"frame-src 'none'",
	"frame-ancestors 'none'",
	"object-src 'none'",
	"base-uri 'self'",
	"form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
	typedRoutes: true,
	reactCompiler: true,
	allowedDevOrigins: ["10.26.216.207"],
	images: {
		remotePatterns: [
			{ protocol: "https", hostname: "api.dicebear.com" },
			{ protocol: "https", hostname: "i.pinimg.com" },
			{ protocol: "https", hostname: "mritcuhqiyieibsbspwt.supabase.co" },
			{ protocol: "https", hostname: "www.google.com" },
			{ protocol: "https", hostname: "i.scdn.co" },
			{ protocol: "https", hostname: "img.avatardecoration.com" },
			{ protocol: "https", hostname: "cdn.cosmos.so" },
			{ protocol: "https", hostname: "cdn.freelogovectors.net" },
		],
	},
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{ key: "Content-Security-Policy", value: contentSecurityPolicy },
					{ key: "X-Frame-Options", value: "DENY" },
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
				],
			},
		];
	},
	async rewrites() {
		return [
			{
				source: "/a/static/:path*",
				destination: "https://us-assets.i.posthog.com/static/:path*",
			},
			{
				source: "/a/:path*",
				destination: "https://us.i.posthog.com/:path*",
			},
		];
	},
};

export default nextConfig;
