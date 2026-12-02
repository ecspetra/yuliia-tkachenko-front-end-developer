import DotsAnimation from '@/app/assets/animation/DotsAnimation'
import BackgroundGeometricShape from '@/app/assets/images/BackgroundGeometricShape'
import BackgroundLinesShape from '@/app/assets/images/BackgroundLinesShape'
import CircleShape from '@/app/assets/images/CircleShape'
import LinesShape from '@/app/assets/images/LinesShape'
import RadialGradientCircle from '@/app/assets/images/RadialGradientCircle'
import ResumeButton from '@/app/components/ResumeButton'
import Section from '@/app/components/Section'
import Title from '@/app/components/Title'
import ContactDetails from '@/components/ContactDetails'
import SocialLinks from '@/components/SocialLinks'
import { SECTION_IDS } from '@/constants/anchors'
import { EMAIL_CONTACT, PHONE_CONTACT } from '@/constants/contactsList'
import useParallax from '@/hooks/useParallax'
import Image from 'next/image'
import { useRef } from 'react'

const BottomBanner = () => {
	const circleRef = useRef<HTMLDivElement>(null)
	useParallax(SECTION_IDS.resume, [{ ref: circleRef, x: -100, y: -150 }])

	return (
		<Section
			id={SECTION_IDS.resume}
			className='flex min-h-screen items-center justify-center bg-zinc-950 py-20 2xl:py-40'
			containerClassName='relative z-10 flex h-full flex-wrap items-center justify-center gap-12 lg:gap-16 lg:flex-nowrap lg:justify-between'
		>
			<div className='relative mb-8 aspect-[400/481] h-full w-full max-w-[70vw] sm:max-w-[45vw] lg:mb-0 lg:max-w-[55vh] 2xl:max-w-xl'>
				<BackgroundLinesShape className='absolute left-1/2 top-1/2 w-screen -translate-x-1/2 -translate-y-1/2 rotate-180 -scale-x-100 opacity-15 sm:w-[70vw] lg:max-h-[65vw] lg:w-[80vh] lg:max-w-[65vw] 2xl:w-[900px]' />
				<div className='absolute left-1/2 top-[10%] z-10 h-[80vw] w-[80vw] -translate-x-1/2 sm:h-[50vw] sm:w-[50vw] lg:h-[65vh] lg:max-h-[45vw] lg:w-[65vh] lg:max-w-[45vw] 2xl:h-[680px] 2xl:w-[680px]'>
					<BackgroundGeometricShape
						variant='5'
						className='animate-bob-subtle h-full w-full'
					/>
				</div>
				<RadialGradientCircle
					color='one'
					className='absolute left-[calc(50%+5vw)] top-[calc(50%+5vw)] h-[160vw] w-[160vw] -translate-x-1/2 -translate-y-1/2 opacity-30 sm:h-[100vw] sm:w-[100vw] lg:left-[80%] lg:top-[80%] lg:h-[100vh] lg:w-[100vh] 2xl:h-[800px] 2xl:w-[800px]'
				/>
				<RadialGradientCircle
					color='two'
					className='absolute left-1/2 top-1/2 h-[180vw] w-[180vw] -translate-x-1/2 -translate-y-1/2 opacity-80 sm:h-[120vw] sm:w-[120vw] lg:h-[120vh] lg:w-[120vh] 2xl:h-[1300px] 2xl:w-[1300px]'
				/>
				<RadialGradientCircle
					color='three'
					className='absolute left-[calc(50%-5vw)] top-[calc(50%-5vw)] h-[160vw] w-[160vw] -translate-x-1/2 -translate-y-1/2 opacity-50 sm:h-[100vw] sm:w-[100vw] lg:left-[20%] lg:top-[20%] lg:h-[100vh] lg:w-[100vh] 2xl:h-[800px] 2xl:w-[800px]'
				/>
				<CircleShape
					isBlurred
					className='animate-bob-fast absolute -right-[10%] bottom-1/2 z-20 h-16 w-16 lg:h-24 lg:w-24'
				/>
				<div
					ref={circleRef}
					className='invisible absolute -bottom-4 left-[15%] z-20 h-8 w-8 lg:-bottom-6 lg:left-[10%] lg:h-12 lg:w-12'
				>
					<CircleShape className='absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2' />
				</div>
				<LinesShape className='absolute right-0 top-[10%] z-20 w-14 lg:w-24' />
				<Image
					className='relative z-10 rounded-xl sm:rounded-3xl'
					src='/assets/images/bottom-banner-image.webp'
					alt='Yuliia Tkachenko outdoors'
					fill
					sizes='(min-width: 1536px) 576px, (min-width: 640px) 45vw, 70vw'
				/>
				<DotsAnimation />
			</div>
			<div className='relative z-40 flex w-full max-w-md flex-col items-center text-center lg:block lg:max-w-2xl lg:text-left'>
				<div className='mb-10 2xl:mb-16'>
					<div className='relative z-10 order-2 flex w-full max-w-md flex-col items-center lg:order-1 lg:block lg:max-w-xl'>
						<Title className='text-5xl sm:text-5xl 2xl:!text-7xl'>
							Let’s work together
						</Title>
						<p className='mb-10 2xl:mb-14'>
							Contact me for collaboration
							<span
								aria-hidden='true'
								className='ml-1 align-middle text-2xl'
							>
								&#128522;
							</span>
						</p>
						<ResumeButton />
					</div>
				</div>
				<SocialLinks
					variant='icon-light'
					className='mb-4 gap-2 lg:justify-start 2xl:mb-8'
				/>
				<ContactDetails
					contacts={[PHONE_CONTACT, EMAIL_CONTACT]}
					variant='inline'
				/>
			</div>
		</Section>
	)
}

export default BottomBanner
