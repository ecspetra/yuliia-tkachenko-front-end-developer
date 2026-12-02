import DotsAnimation from '@/app/assets/animation/DotsAnimation'
import BackgroundGeometricShape from '@/app/assets/images/BackgroundGeometricShape'
import BackgroundLinesShape from '@/app/assets/images/BackgroundLinesShape'
import CircleShape from '@/app/assets/images/CircleShape'
import LinesShape from '@/app/assets/images/LinesShape'
import RadialGradientCircle from '@/app/assets/images/RadialGradientCircle'
import SpinningCircleShape from '@/app/assets/images/SpinningCircleShape'
import Section from '@/app/components/Section'
import SectionHeading from '@/app/components/SectionHeading'
import { SECTION_IDS } from '@/constants/anchors'
import useParallax from '@/hooks/useParallax'
import { useRef } from 'react'

const Education = () => {
	const geometricShapeRef = useRef<HTMLDivElement>(null)
	const linesShapeRef = useRef<HTMLDivElement>(null)
	const circleRef = useRef<HTMLDivElement>(null)
	useParallax(SECTION_IDS.education, [
		{ ref: geometricShapeRef, y: -250 },
		{ ref: linesShapeRef, x: -100, y: 350 },
		{ ref: circleRef, x: 100, y: 50 },
	])

	return (
		<Section
			id={SECTION_IDS.education}
			className='py-4 sm:py-20 2xl:py-40'
			background={<DotsAnimation />}
		>
			<div className='relative rounded-xl bg-zinc-950 text-center sm:rounded-3xl'>
				<div
					ref={circleRef}
					className='invisible absolute -top-4 left-[25%] z-20 h-8 w-8 lg:-top-12'
				>
					<CircleShape className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2' />
				</div>
				<div className='relative overflow-hidden rounded-xl px-6 py-20 sm:rounded-3xl sm:py-32 2xl:py-40'>
					<div
						ref={linesShapeRef}
						className='invisible absolute -right-[60%] bottom-[60%] z-10 w-screen sm:w-[70vw] lg:bottom-[35%] lg:max-h-[65vw] lg:max-w-[65vw] xl:-right-[30%] xl:w-[80vh] 2xl:w-[900px]'
					>
						<BackgroundLinesShape className='absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 opacity-10' />
					</div>
					<RadialGradientCircle
						color='one'
						className='absolute left-[95%] top-[35%] h-[1300px] w-[1300px] -translate-x-1/2 -translate-y-1/2 opacity-30'
					/>
					<RadialGradientCircle
						color='three'
						className='absolute left-[85%] top-full h-[1000px] w-[1000px] -translate-x-1/2 -translate-y-1/2 opacity-30'
					/>
					<SpinningCircleShape className='animate-spin-slow absolute -bottom-8 left-[20%] z-20 h-[15vw] w-[15vw] rounded-full lg:-bottom-20 lg:h-[20vh] lg:max-h-[15vw] lg:w-[20vh] lg:max-w-[15vw] 2xl:h-40 2xl:w-40' />
					<div
						ref={geometricShapeRef}
						className='invisible absolute -left-[20%] top-[60%] h-[25vw] w-[25vw]'
					>
						<BackgroundGeometricShape
							variant='4'
							className='absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2'
						/>
					</div>
					<LinesShape className='absolute left-[85%] top-[15%] z-20 w-14 sm:left-[90%] lg:w-24' />
					<div className='relative z-40'>
						<SectionHeading
							kicker='Education'
							title='Master’s Degree in Computer Science'
						/>
						<p>Pryazovskyi State Technical University</p>
						<p className='text-base text-zinc-400'>Ukraine, 2018</p>
					</div>
				</div>
			</div>
		</Section>
	)
}

export default Education
