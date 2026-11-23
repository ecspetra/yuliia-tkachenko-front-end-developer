import BackgroundLinesShape from '@/app/assets/images/BackgroundLinesShape'
import Title from '@/app/components/Title'
import SkillsItem from '@/components/Skills/SkillsItem'
import { SKILLS_LIST } from '@/constants/skillsList'
import dynamic from 'next/dynamic'

const RadialGradientCircle = dynamic(
	() => import('@/app/assets/images/RadialGradientCircle'),
	{ ssr: false }
)

const BackgroundGeometricShape = dynamic(
	() => import('@/app/assets/images/BackgroundGeometricShape'),
	{ ssr: false }
)

const CircleShape = dynamic(() => import('@/app/assets/images/CircleShape'), {
	ssr: false,
})

const Skills = () => {
	return (
		<div
			className='relative pt-20 2xl:pt-40 pb-40 2xl:pb-20 w-screen overflow-hidden'
			id='skills'
		>
			<div className='top-0 left-0 absolute bg-zinc-950 w-full h-full overflow-hidden'>
				<BackgroundLinesShape className='top-[95%] lg:top-[calc(50%+400px)] left-[15%] lg:left-[calc(50%-400px)] z-10 absolute opacity-15 w-[100vw] sm:w-[70vw] lg:w-[80vh] 2xl:w-[900px] lg:max-w-[65vw] lg:max-h-[65vw] -rotate-90 -translate-x-1/2 -translate-y-1/2' />
			</div>
			<div className='z-10 relative mx-auto px-6 h-full container'>
				<div className='z-40 relative text-center'>
					<Title variant='h3'>Skills</Title>
					<Title>My Tech Stack</Title>
				</div>
				<div className='relative mx-auto max-w-full lg:max-w-5xl'>
					<RadialGradientCircle
						color='global-color-one'
						className='top-[40%] lg:top-1/2 left-[20%] lg:left-1/2 absolute opacity-25 lg:opacity-50 w-[1300px] 2xl:w-[1600px] h-[1300px] 2xl:h-[1600px] -translate-x-1/2 -translate-y-1/2'
					/>
					<RadialGradientCircle
						color='global-color-three'
						className='top-[40%] lg:top-[65%] left-[40%] lg:left-[50%] absolute opacity-15 lg:opacity-30 w-[1000px] h-[1000px] -translate-x-1/2 -translate-y-1/2'
					/>
					<div className='hidden sm:block -top-24 -left-24 lg:-left-32 absolute w-[420px] h-[420px]'>
						<div className='up-down-animated-shape up-down-animated-shape--decreased'>
							<BackgroundGeometricShape
								variant='3'
								className='opacity-60 w-[420px] h-[420px]'
							/>
						</div>
					</div>
					<CircleShape
						className='-right-4 lg:-right-10 -bottom-10 z-20 absolute w-16 lg:w-24 h-16 lg:h-24 up-down-animated-shape up-down-animated-shape--slow'
						isBlurred
					/>
					<SkillsItem skills={SKILLS_LIST} />
				</div>
			</div>
		</div>
	)
}

export default Skills
