import RadialGradientCircle from '@/app/assets/images/RadialGradientCircle'
import Section from '@/app/components/Section'
import SectionHeading from '@/app/components/SectionHeading'
import ExperienceItem from '@/components/Experience/ExperienceItem'
import { SECTION_IDS } from '@/constants/anchors'
import {
	EXPERIENCE_LIST,
	VOLUNTEER_EXPERIENCE,
} from '@/constants/experienceList'

const HEADING_SPACING = 'mb-16 lg:mb-20 2xl:mb-40'

const Experience = () => (
	<Section
		id={SECTION_IDS.experience}
		isNarrow
		className='w-full lg:overflow-visible'
		containerClassName='relative px-4 py-20 2xl:py-36'
	>
		<RadialGradientCircle
			color='one'
			className='absolute left-[5%] top-[110%] hidden h-[1300px] w-[1300px] -translate-x-1/2 -translate-y-1/2 opacity-30 lg:block'
		/>
		<RadialGradientCircle
			color='two'
			className='absolute left-[15%] top-[110%] hidden h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 opacity-30 lg:block'
		/>
		<SectionHeading
			kicker='Work'
			kickerClassName='flex justify-center'
			title='Experience'
			titleClassName={HEADING_SPACING}
		/>
		<div className='mb-24 sm:mb-40'>
			{EXPERIENCE_LIST.map(item => (
				<ExperienceItem
					key={`${item.company}-${item.date}`}
					experience={item}
				/>
			))}
		</div>
		<SectionHeading title='Volunteering' titleClassName={HEADING_SPACING} />
		<ExperienceItem experience={VOLUNTEER_EXPERIENCE} />
	</Section>
)

export default Experience
