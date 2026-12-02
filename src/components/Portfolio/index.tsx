import CircleShape from '@/app/assets/images/CircleShape'
import RadialGradientCircle from '@/app/assets/images/RadialGradientCircle'
import Section from '@/app/components/Section'
import SectionHeading from '@/app/components/SectionHeading'
import PortfolioFrontEndItem from '@/components/Portfolio/PortfolioFrontEndItem'
import PortfolioUIUXDesignItem from '@/components/Portfolio/PortfolioUIUXDesignItem'
import { SECTION_IDS } from '@/constants/anchors'
import {
	FRONT_END_DEVELOPER_PROJECTS_LIST,
	UI_UX_DESIGNER_PROJECTS_LIST,
} from '@/constants/projectsList'
import useParallax from '@/hooks/useParallax'
import { useRef } from 'react'

const HEADING_CLASSNAME = 'mx-auto max-w-2xl'
const TITLE_SPACING = 'mb-16 lg:mb-20 2xl:mb-40'

const Portfolio = () => {
	const circleRef = useRef<HTMLDivElement>(null)
	useParallax(SECTION_IDS.designPortfolio, [
		{ ref: circleRef, x: -100, y: 150 },
	])

	return (
		<Section
			id={SECTION_IDS.portfolio}
			isNarrow
			containerClassName='py-20 2xl:py-40'
		>
			<SectionHeading
				kicker='Portfolio'
				kickerClassName='flex justify-center'
				title='A few of my pet projects from Software Developer portfolio'
				className={HEADING_CLASSNAME}
				titleClassName={TITLE_SPACING}
			/>
			<div className='mb-20 flex w-full flex-wrap items-stretch justify-center gap-4 lg:mb-40'>
				{FRONT_END_DEVELOPER_PROJECTS_LIST.map((project, idx) => (
					<PortfolioFrontEndItem
						key={project.title}
						project={project}
						isReversed={idx % 2 === 0}
						hasSecondaryGlow={idx !== 2}
						hasFloatingCircle={idx === 1}
					/>
				))}
			</div>
			<div id={SECTION_IDS.designPortfolio}>
				<SectionHeading
					kicker='Portfolio'
					kickerClassName='flex justify-center'
					title='A few of my pet projects from UI/UX designer portfolio'
					className={HEADING_CLASSNAME}
					titleClassName={TITLE_SPACING}
				/>
			</div>
			<div className='relative mx-auto grid max-w-2xl grid-cols-3 gap-4'>
				<RadialGradientCircle
					color='one'
					className='absolute left-1/2 top-1/2 h-[180vw] w-[180vw] -translate-x-1/2 -translate-y-1/2 opacity-30 sm:h-[120vw] sm:w-[120vw] lg:h-[120vh] lg:w-[120vh] 2xl:h-[1300px] 2xl:w-[1300px]'
				/>
				<RadialGradientCircle
					color='three'
					className='absolute left-[75%] top-[80%] h-[160vw] w-[160vw] -translate-x-1/2 -translate-y-1/2 opacity-30 sm:h-[100vw] sm:w-[100vw] lg:h-[100vh] lg:w-[100vh] 2xl:h-[1000px] 2xl:w-[1000px]'
				/>
				<div
					ref={circleRef}
					className='invisible absolute -right-[20%] bottom-[60%] z-20 h-4 w-4'
				>
					<CircleShape className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2' />
				</div>
				{UI_UX_DESIGNER_PROJECTS_LIST.map((project, idx) => (
					<PortfolioUIUXDesignItem
						key={project.title}
						project={project}
						index={idx}
					/>
				))}
			</div>
		</Section>
	)
}

export default Portfolio
