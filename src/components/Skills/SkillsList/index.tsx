import { SKILL_CATEGORIES, Skill } from '@/constants/skillsList'
import classNames from 'classnames'
import dynamic from 'next/dynamic'
import { CSSProperties, FC } from 'react'

const BackgroundGeometricShape = dynamic(
	() => import('@/app/assets/images/BackgroundGeometricShape'),
	{ ssr: false }
)

// Deterministic pseudo-random (same on server and client — no hydration mismatch)
const seededRandom = (seed: number) => {
	let t = (seed + 0x6d2b79f5) | 0
	t = Math.imul(t ^ (t >>> 15), t | 1)
	t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const getFloatStyle = (index: number): CSSProperties => {
	const rand = (n: number) => seededRandom(index * 97 + n)
	const offset = (n: number, max: number) =>
		`${((rand(n) * 2 - 1) * max).toFixed(2)}px`

	return {
		'--float-x1': offset(1, 6),
		'--float-y1': offset(2, 5),
		'--float-x2': offset(3, 6),
		'--float-y2': offset(4, 5),
		'--float-x3': offset(5, 6),
		'--float-y3': offset(6, 5),
		'--float-r': `${((rand(7) * 2 - 1) * 1.2).toFixed(2)}deg`,
		'--float-duration': `${(9 + rand(8) * 7).toFixed(2)}s`,
		'--float-delay': `-${(rand(9) * 16).toFixed(2)}s`,
	} as CSSProperties
}

type PropsType = {
	skills: Skill[]
}

const SkillsList: FC<PropsType> = ({ skills }) => (
	<div className='relative mx-auto max-w-[60rem]'>
		<div className='z-0 relative p-8 sm:p-16 skills-stage'>
			<ul
				className='flex flex-wrap justify-center items-start gap-x-6 gap-y-3 sm:gap-x-10 sm:gap-y-6 md:gap-x-12 md:gap-y-8'
				aria-label='Technologies and tools'
			>
				{skills.map(({ name, category }, index) => (
					<li
						key={name}
						style={getFloatStyle(index)}
						className={classNames(
							'skill-float bg-background-color/40 font-mono font-light text-lg sm:text-3xl md:text-4xl tracking-tight whitespace-nowrap',
							SKILL_CATEGORIES[category].textClassName
						)}
					>
						{name}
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

export default SkillsList
