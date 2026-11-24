import Footer from '@/app/components/Footer'
import Header from '@/app/components/Header'
import Education from '@/components/Education'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import TopBanner from '@/components/TopBanner'
import { ColorSchemeProvider } from '@/context/ColorSchemeContext'
import { JetBrains_Mono, Urbanist } from 'next/font/google'
import BottomBanner from '../components/BottomBanner'
import Projects from '../components/Portfolio'
import Summary from '../components/Summary'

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

const Home = () => (
	<ColorSchemeProvider>
		<Header className={`${urbanistFont.variable} font-sans text-white`} />
		<main
			className={`flex min-h-screen flex-col items-center justify-between ${urbanistFont.variable} ${monoFont.variable} font-sans font-normal leading-normal tracking-wide text-lg text-white`}
		>
			<TopBanner />
			<Summary />
			<Skills />
			<Experience />
			<Education />
			<Projects />
			<BottomBanner />
		</main>
		<Footer className={`${urbanistFont.variable} font-sans`} />
	</ColorSchemeProvider>
)

export default Home
