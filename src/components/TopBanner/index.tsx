import DotsAnimation from '@/app/assets/animation/DotsAnimation'
import BackgroundGeometricShape from '@/app/assets/images/BackgroundGeometricShape'
import BackgroundLinesShape from '@/app/assets/images/BackgroundLinesShape'
import CircleShape from '@/app/assets/images/CircleShape'
import LinesShape from '@/app/assets/images/LinesShape'
import RadialGradientCircle from '@/app/assets/images/RadialGradientCircle'
import SpinningCircleShape from '@/app/assets/images/SpinningCircleShape'
import ResumeButton from '@/app/components/ResumeButton'
import Section from '@/app/components/Section'
import TextSVG from '@/app/components/TextSVG'
import Title from '@/app/components/Title'
import TitleAnimated from '@/app/components/Title/TitleAnimated'
import { SECTION_IDS } from '@/constants/anchors'
import useParallax from '@/hooks/useParallax'
import Image from 'next/image'
import { useRef } from 'react'

const TopBanner = () => {
	const circleRef = useRef<HTMLDivElement>(null)
	useParallax(SECTION_IDS.top, [{ ref: circleRef, x: -100, y: -150 }])

	return (
		<Section
			id={SECTION_IDS.top}
			containerClassName='flex min-h-screen flex-wrap items-center justify-center gap-12 lg:gap-16 py-24 lg:flex-nowrap lg:justify-between 2xl:py-60'
		>
			<div className='relative z-10 order-2 flex w-full max-w-md flex-col items-center lg:order-1 lg:block lg:max-w-xl'>
				<TitleAnimated />
				<p className='mb-8 text-3xl font-semibold leading-tight 2xl:mb-12'>
					<TextSVG text='Software Developer' />
				</p>
				<ResumeButton />
			</div>
			<div className='relative order-1 mb-8 aspect-[400/481] h-full w-full max-w-[70vw] sm:max-w-[45vw] lg:order-2 lg:mb-0 lg:max-w-[55vh] 2xl:max-w-xl'>
				<BackgroundLinesShape className='absolute left-1/2 top-1/2 w-screen -translate-x-1/2 -translate-y-1/2 opacity-15 sm:w-[70vw] lg:max-h-[65vw] lg:w-[80vh] lg:max-w-[65vw] 2xl:w-[900px]' />
				<BackgroundGeometricShape
					variant='1'
					className='animate-bob absolute -left-[30%] -top-[10%] h-[45vw] w-[45vw] sm:h-[30vw] sm:w-[30vw] xl:h-[35vh] xl:w-[35vh] 2xl:h-[400px] 2xl:w-[400px]'
				/>
				<SpinningCircleShape className='animate-spin-slow absolute -top-[5%] left-[10%] z-20 h-[15vw] w-[15vw] rounded-full lg:h-[20vh] lg:max-h-[15vw] lg:w-[20vh] lg:max-w-[15vw] 2xl:h-40 2xl:w-40' />
				<RadialGradientCircle
					color='one'
					className='absolute left-1/2 top-1/2 h-[180vw] w-[180vw] -translate-x-1/2 -translate-y-1/2 opacity-80 sm:h-[120vw] sm:w-[120vw] lg:h-[120vh] lg:w-[120vh] 2xl:h-[1300px] 2xl:w-[1300px]'
				/>
				<RadialGradientCircle
					color='two'
					className='absolute left-[calc(50%-8vw)] top-[calc(50%+10vw)] h-[160vw] w-[160vw] -translate-x-1/2 -translate-y-1/2 opacity-20 sm:h-[100vw] sm:w-[100vw] lg:h-[100vh] lg:w-[100vh] 2xl:left-[15%] 2xl:top-[85%] 2xl:h-[800px] 2xl:w-[800px]'
				/>
				<RadialGradientCircle
					color='three'
					className='absolute left-[calc(50%+8vw)] top-[calc(50%-10vw)] h-[160vw] w-[160vw] -translate-x-1/2 -translate-y-1/2 opacity-40 sm:h-[100vw] sm:w-[100vw] lg:h-[100vh] lg:w-[100vh] 2xl:left-[85%] 2xl:top-[15%] 2xl:h-[800px] 2xl:w-[800px]'
				/>
				<CircleShape
					isBlurred
					className='animate-bob-fast absolute -right-[10%] bottom-[30%] z-20 h-16 w-16 lg:h-24 lg:w-24'
				/>
				<div
					ref={circleRef}
					className='invisible absolute -bottom-4 right-[15%] z-20 h-8 w-8 lg:-bottom-32 lg:-right-[5%] lg:h-12 lg:w-12'
				>
					<CircleShape className='absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2' />
				</div>
				<LinesShape className='absolute right-0 top-[20%] z-20 w-14 lg:w-24' />
				<Image
					className='relative z-10 rounded-xl sm:rounded-3xl'
					src='/assets/images/top-banner-image.webp'
					alt='Portrait of Yuliia Tkachenko'
					fill
					sizes='(min-width: 1536px) 576px, (min-width: 640px) 45vw, 70vw'
					priority
				/>
				<DotsAnimation />
			</div>
		</Section>
	)
}

export default TopBanner
