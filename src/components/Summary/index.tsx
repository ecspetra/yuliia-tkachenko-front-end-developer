import BackgroundGeometricShape from '@/app/assets/images/BackgroundGeometricShape'
import CircleShape from '@/app/assets/images/CircleShape'
import RadialGradientCircle from '@/app/assets/images/RadialGradientCircle'
import Section from '@/app/components/Section'
import SectionHeading from '@/app/components/SectionHeading'
import ContactDetails from '@/components/ContactDetails'
import SocialLinks from '@/components/SocialLinks'
import { SECTION_IDS } from '@/constants/anchors'
import { CONTACTS_LIST } from '@/constants/contactsList'
import useParallax from '@/hooks/useParallax'
import Image from 'next/image'
import { FC, ReactNode, useRef } from 'react'

const Highlight: FC<{ children: ReactNode }> = ({ children }) => (
	<span className='underline'>{children}</span>
)

const Summary = () => {
	const imageRef = useRef<HTMLDivElement>(null)
	const circleRef = useRef<HTMLDivElement>(null)
	useParallax(SECTION_IDS.summary, [
		{ ref: imageRef, y: -150 },
		{ ref: circleRef, x: 100, y: 250 },
	])

	return (
		<Section
			id={SECTION_IDS.summary}
			isNarrow
			containerClassName='py-20 2xl:py-60'
		>
			<div className='mx-auto mb-12 flex w-full flex-wrap justify-center gap-16 lg:flex-nowrap lg:justify-between'>
				<div className='relative flex w-full max-w-full flex-grow items-end lg:max-w-[50%]'>
					<RadialGradientCircle
						color='one'
						className='absolute left-1/2 top-1/2 h-[110vw] w-[110vw] -translate-x-1/2 -translate-y-1/2 opacity-40 lg:h-[800px] lg:w-[800px] 2xl:h-[1300px] 2xl:w-[1300px]'
					/>
					<RadialGradientCircle
						color='two'
						className='absolute left-[95%] top-[65%] h-[110vw] w-[110vw] -translate-x-1/2 -translate-y-1/2 opacity-20 lg:h-[800px] lg:w-[800px]'
					/>
					<div
						ref={circleRef}
						className='invisible absolute -left-4 top-[30%] z-20 h-8 w-8 lg:-left-[10%]'
					>
						<CircleShape className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2' />
					</div>
					<div className='absolute -right-4 bottom-24 z-20 flex max-w-32 flex-col items-start justify-center px-5 text-sm font-bold uppercase text-zinc-950 lg:-right-[3%] lg:top-[20%]'>
						<BackgroundGeometricShape
							variant='2'
							className='absolute left-1/2 top-1/2 w-44 -translate-x-1/2 -translate-y-1/2'
						/>
						<span className='relative z-30 text-7xl'>6+</span>
						<p className='relative z-30 font-bold leading-none'>
							years of experience
						</p>
					</div>
					<div
						ref={imageRef}
						className='relative z-10 aspect-[4/3] h-fit w-full overflow-hidden rounded-xl sm:rounded-3xl'
					>
						<Image
							className='h-full w-full object-cover'
							src='/assets/images/summary-image.webp'
							alt='Laptop and mechanical keyboard on a desk'
							fill
							sizes='(min-width: 1024px) 500px, 100vw'
						/>
					</div>
				</div>
				<div className='relative z-40 w-full text-center sm:w-[80%] lg:max-w-[50%] lg:text-left'>
					<SectionHeading
						kicker='Summary'
						title='About me'
						className='lg:text-left'
					/>
					<p className='mb-4'>
						I offer <Highlight>over 6 years</Highlight> of
						commercial work experience in Web Development:{' '}
						<Highlight>2.5 years</Highlight> as a Software Developer
						and <Highlight>4 years</Highlight> as a UI/UX designer.
					</p>
					<p className='mb-12'>
						During this time, I have contributed to creating and
						developing <Highlight>20+ projects</Highlight> of
						various sizes and complexity. I have established myself
						as a software developer with a passion for creating
						efficient and innovative solutions to complex problems.
					</p>
					<p className='mb-4'>My contacts:</p>
					<ContactDetails contacts={CONTACTS_LIST} />
				</div>
			</div>
			<SocialLinks isShowTitle />
		</Section>
	)
}

export default Summary
