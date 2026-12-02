import BackgroundGeometricShape from '@/app/assets/images/BackgroundGeometricShape'
import BackgroundLinesShape from '@/app/assets/images/BackgroundLinesShape'
import RadialGradientCircle from '@/app/assets/images/RadialGradientCircle'
import Section from '@/app/components/Section'
import SectionHeading from '@/app/components/SectionHeading'
import SkillsList from '@/components/Skills/SkillsList'
import { SECTION_IDS } from '@/constants/anchors'
import { SKILLS_LIST } from '@/constants/skillsList'

const Skills = () => (
	<Section
		id={SECTION_IDS.skills}
		className='pb-16 pt-20 2xl:pb-40 2xl:pt-40'
		containerClassName='relative z-10 h-full'
		background={
			<div className='absolute left-0 top-0 h-full w-full overflow-hidden bg-zinc-950'>
				<BackgroundLinesShape className='absolute left-[15%] top-[95%] z-10 w-screen -translate-x-1/2 -translate-y-1/2 -rotate-90 opacity-15 sm:w-[70vw] lg:left-[calc(50%-400px)] lg:top-[calc(50%+400px)] lg:max-h-[65vw] lg:w-[80vh] lg:max-w-[65vw] 2xl:w-[900px]' />
			</div>
		}
	>
		<SectionHeading kicker='Skills' title='My Tech Stack' />
		<div className='relative mx-auto max-w-full lg:max-w-5xl'>
			<RadialGradientCircle
				color='one'
				className='absolute left-[20%] top-[40%] h-[1300px] w-[1300px] -translate-x-1/2 -translate-y-1/2 opacity-25 lg:left-1/2 lg:top-1/2 lg:opacity-50 2xl:h-[1600px] 2xl:w-[1600px]'
			/>
			<RadialGradientCircle
				color='three'
				className='absolute left-[40%] top-[40%] h-[1000px] w-[1000px] -translate-x-1/2 -translate-y-1/2 opacity-15 lg:left-1/2 lg:top-[65%] lg:opacity-30'
			/>
			<div className='absolute -left-24 -top-24 hidden h-[420px] w-[420px] sm:block lg:-left-32'>
				<div className='animate-bob-subtle'>
					<BackgroundGeometricShape
						variant='3'
						className='h-[420px] w-[420px]'
					/>
				</div>
			</div>
			<SkillsList skills={SKILLS_LIST} />
		</div>
	</Section>
)

export default Skills
