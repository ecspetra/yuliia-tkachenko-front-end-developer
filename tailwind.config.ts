import type { Config } from 'tailwindcss'

const config: Config = {
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/constants/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			keyframes: {
				bob: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(20%)' },
				},
				'bob-subtle': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(10%)' },
				},
				'grow-x': {
					from: { width: '0' },
					to: { width: '100%' },
				},
				'skill-float': {
					'0%, 100%': {
						transform: 'translate3d(0, 0, 0) rotate(0deg)',
					},
					'25%': {
						transform:
							'translate3d(var(--float-x1), var(--float-y1), 0) rotate(var(--float-r))',
					},
					'50%': {
						transform:
							'translate3d(var(--float-x2), var(--float-y2), 0) rotate(0deg)',
					},
					'75%': {
						transform:
							'translate3d(var(--float-x3), var(--float-y3), 0) rotate(calc(var(--float-r) * -1))',
					},
				},
			},
			animation: {
				bob: 'bob 6s ease-in-out infinite',
				'bob-fast': 'bob 4s ease-in-out infinite',
				'bob-subtle': 'bob-subtle 6s ease-in-out infinite',
				'spin-slow': 'spin 13s linear infinite',
				'grow-x': 'grow-x 4s linear',
				'skill-float':
					'skill-float var(--float-duration, 12s) ease-in-out var(--float-delay, 0s) infinite',
			},
			fontFamily: {
				sans: ['var(--font-urbanist)'],
				mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
			},
			colors: {
				'background-color':
					'rgb(var(--background-color) / <alpha-value>)',
				'global-color-one-scheme-1':
					'rgb(var(--global-color-one-scheme-1) / <alpha-value>)',
				'global-color-two-scheme-1':
					'rgb(var(--global-color-two-scheme-1) / <alpha-value>)',
				'global-color-three-scheme-1':
					'rgb(var(--global-color-three-scheme-1) / <alpha-value>)',
				'global-color-four-scheme-1':
					'rgb(var(--global-color-four-scheme-1) / <alpha-value>)',
				'global-color-one-scheme-2':
					'rgb(var(--global-color-one-scheme-2) / <alpha-value>)',
				'global-color-two-scheme-2':
					'rgb(var(--global-color-two-scheme-2) / <alpha-value>)',
				'global-color-three-scheme-2':
					'rgb(var(--global-color-three-scheme-2) / <alpha-value>)',
				'global-color-four-scheme-2':
					'rgb(var(--global-color-four-scheme-2) / <alpha-value>)',
				'global-color-one-scheme-3':
					'rgb(var(--global-color-one-scheme-3) / <alpha-value>)',
				'global-color-two-scheme-3':
					'rgb(var(--global-color-two-scheme-3) / <alpha-value>)',
				'global-color-three-scheme-3':
					'rgb(var(--global-color-three-scheme-3) / <alpha-value>)',
				'global-color-four-scheme-3':
					'rgb(var(--global-color-four-scheme-3) / <alpha-value>)',
				'global-color-one-scheme-4':
					'rgb(var(--global-color-one-scheme-4) / <alpha-value>)',
				'global-color-two-scheme-4':
					'rgb(var(--global-color-two-scheme-4) / <alpha-value>)',
				'global-color-three-scheme-4':
					'rgb(var(--global-color-three-scheme-4) / <alpha-value>)',
				'global-color-four-scheme-4':
					'rgb(var(--global-color-four-scheme-4) / <alpha-value>)',
			},
		},
	},
	plugins: [],
}
export default config
