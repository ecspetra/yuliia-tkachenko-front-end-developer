import Footer from '@/app/components/Footer'
import Header from '@/app/components/Header'
import BottomBanner from '@/components/BottomBanner'
import Education from '@/components/Education'
import Experience from '@/components/Experience'
import Portfolio from '@/components/Portfolio'
import Skills from '@/components/Skills'
import Summary from '@/components/Summary'
import TopBanner from '@/components/TopBanner'
import { ColorSchemeProvider } from '@/context/ColorSchemeContext'

const Home = () => (
	<ColorSchemeProvider>
		<Header />
		<main className='flex min-h-screen flex-col items-center justify-between text-lg font-normal leading-normal tracking-wide'>
			<TopBanner />
			<Summary />
			<Skills />
			<Experience />
			<Education />
			<Portfolio />
			<BottomBanner />
		</main>
		<Footer />
	</ColorSchemeProvider>
)

export default Home
