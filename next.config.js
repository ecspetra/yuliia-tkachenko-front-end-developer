/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	output: 'export',
	images: {
		unoptimized: true,
	},
	turbopack: {
		root: __dirname,
	},
	// Don't generate AGENTS.md for AI agents on `next dev`
	agentRules: false,
	experimental: {
		agentUpgrade: false,
	},
}

module.exports = nextConfig
