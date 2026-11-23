import dynamic from 'next/dynamic'
import { FC } from 'react'

const BackgroundGeometricShape = dynamic(
	() => import('@/app/assets/images/BackgroundGeometricShape'),
	{ ssr: false }
)

type PropsType = {
	skills: string[]
}

const SkillsItem: FC<PropsType> = ({ skills }) => (
	<div className='relative mx-auto max-w-[60rem]'>
		<div className='z-0 relative p-8 sm:p-16 skills-stage'>
			<ul
				className='flex flex-wrap justify-center items-start gap-3 sm:gap-6 md:gap-8'
				aria-label='Technologies and tools'
			>
				{skills.map(skill => (
					<li
						key={skill}
						className='bg-background-color/40 font-bold text-lg sm:text-3xl md:text-4xl'
					>
						{skill}
					</li>
				))}
			</ul>
		</div>
		<div className='hidden sm:block -right-8 sm:-right-16 -bottom-14 sm:-bottom-20 z-20 absolute w-20 sm:w-36 lg:w-44 h-20 sm:h-36 lg:h-44'>
			<div className='up-down-animated-shape up-down-animated-shape--slow'>
				<BackgroundGeometricShape
					variant='4'
					className='w-full h-full'
				/>
			</div>
		</div>
	</div>
)

export default SkillsItem
