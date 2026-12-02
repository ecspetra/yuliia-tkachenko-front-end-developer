import { cn } from '@/lib/cn'
import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import { JetBrains_Mono, Urbanist } from 'next/font/google'
import Head from 'next/head'

const urbanistFont = Urbanist({
	weight: ['400', '600', '700', '800'],
	subsets: ['latin'],
	variable: '--font-urbanist',
})

const monoFont = JetBrains_Mono({
	weight: ['300'],
	subsets: ['latin'],
	variable: '--font-mono',
})

const App = ({ Component, pageProps }: AppProps) => (
	<>
		<Head>
			<title>Yuliia Tkachenko | Software Developer</title>
			<meta
				name='viewport'
				content='width=device-width, initial-scale=1'
			/>
		</Head>
		<div
			className={cn(
				urbanistFont.variable,
				monoFont.variable,
				'font-sans text-white'
			)}
		>
			<Component {...pageProps} />
		</div>
	</>
)

export default App
