import CircleShape from '@/app/assets/images/CircleShape'
import RadialGradientCircle from '@/app/assets/images/RadialGradientCircle'
import Button from '@/app/components/Button'
import Title from '@/app/components/Title'
import LazyVideo from '@/components/Portfolio/LazyVideo'
import TechStackList from '@/components/TechStackList'
import { SECTION_IDS } from '@/constants/anchors'
import { EXTERNAL_LINK_PROPS } from '@/constants/links'
import { FrontEndProject } from '@/constants/projectsList'
import useParallax from '@/hooks/useParallax'
import useScrollReveal from '@/hooks/useScrollReveal'
import { cn } from '@/lib/cn'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { faSquareArrowUpRight } from '@fortawesome/free-solid-svg-icons'
import Image from 'next/image'
import { FC, useRef } from 'react'

type PropsType = {
	project: FrontEndProject
	isReversed: boolean
	hasSecondaryGlow?: boolean
	hasFloatingCircle?: boolean
}

const MEDIA_RADIUS = 'rounded-xl sm:rounded-3xl'

const PortfolioFrontEndItem: FC<PropsType> = ({
	project: {
		title,
		description,
		repositoryLink,
		previewLink,
		techStack,
		image,
		video,
		notes,
	},
	isReversed,
	hasSecondaryGlow = false,
	hasFloatingCircle = false,
}) => {
	const mediaRef = useRef<HTMLDivElement>(null)
	const circleRef = useRef<HTMLDivElement>(null)
	useScrollReveal(mediaRef)
	useParallax(SECTION_IDS.portfolio, [{ ref: circleRef, x: 100, y: 250 }])

	return (
		<article className='mb-14 flex flex-wrap items-start justify-center gap-16 last:mb-0 lg:mb-40 lg:flex-nowrap lg:justify-between'>
			<div
				className={cn(
					'relative w-full sm:max-w-[80%] lg:max-w-[65%]',
					isReversed ? 'lg:order-last' : 'lg:order-first'
				)}
			>
				<RadialGradientCircle
					color={isReversed ? 'two' : 'three'}
					className='absolute left-[25%] top-[40%] h-[180vw] w-[180vw] -translate-x-1/2 -translate-y-1/2 opacity-30 sm:h-[120vw] sm:w-[120vw] lg:h-[120vh] lg:w-[120vh] 2xl:h-[1300px] 2xl:w-[1300px]'
				/>
				{hasSecondaryGlow && (
					<RadialGradientCircle
						color={isReversed ? 'one' : 'two'}
						className='absolute left-[80%] top-[80%] h-[160vw] w-[160vw] -translate-x-1/2 -translate-y-1/2 opacity-30 sm:h-[100vw] sm:w-[100vw] lg:h-[100vh] lg:w-[100vh] 2xl:h-[800px] 2xl:w-[800px]'
					/>
				)}
				{hasFloatingCircle && (
					<div
						ref={circleRef}
						className='invisible absolute -left-[5%] top-[20%] z-20 h-12 w-12 lg:-left-[15%]'
					>
						<CircleShape className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2' />
					</div>
				)}
				<div
					ref={mediaRef}
					className={cn(
						'relative z-10 aspect-[2940/1668] h-full w-full bg-zinc-800',
						MEDIA_RADIUS
					)}
				>
					{video ? (
						<LazyVideo
							src={video}
							poster={image}
							label={`${title} demo`}
							className={cn(
								'h-full w-full object-cover',
								MEDIA_RADIUS
							)}
						/>
					) : (
						<a
							href={image}
							{...EXTERNAL_LINK_PROPS}
							className={cn('block h-full w-full', MEDIA_RADIUS)}
						>
							<Image
								className={cn(
									'h-full w-full object-cover mix-blend-luminosity',
									MEDIA_RADIUS
								)}
								src={image}
								alt={`${title} screenshot`}
								fill
								sizes='(min-width: 1024px) 50vw, 80vw'
							/>
						</a>
					)}
				</div>
			</div>
			<div
				className={cn(
					'relative z-40 w-full text-center lg:max-w-[35%] lg:text-left',
					isReversed ? 'lg:order-first' : 'lg:order-last'
				)}
			>
				<Title variant='subtitle' className='mb-6'>
					{title}
				</Title>
				<TechStackList
					label='Created with:'
					techStack={techStack}
					className='mb-8 justify-center lg:justify-start'
					justify='center'
				/>
				<p className='mb-8 text-base'>{description}</p>
				{notes && (
					<p className='mb-8 text-sm text-zinc-500'>* {notes}</p>
				)}
				{(previewLink || repositoryLink) && (
					<div className='mx-auto flex max-w-md flex-wrap items-center justify-center gap-4 lg:mx-0 lg:max-w-full lg:flex-nowrap lg:justify-start'>
						{previewLink && (
							<Button
								href={previewLink}
								icon={faSquareArrowUpRight}
							>
								Preview
							</Button>
						)}
						{repositoryLink && (
							<Button
								variant='secondary'
								href={repositoryLink}
								icon={faGithub}
							>
								GitHub
							</Button>
						)}
					</div>
				)}
			</div>
		</article>
	)
}

export default PortfolioFrontEndItem
