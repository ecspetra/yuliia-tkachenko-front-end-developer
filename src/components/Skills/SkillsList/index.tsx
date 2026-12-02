import BackgroundGeometricShape from '@/app/assets/images/BackgroundGeometricShape'
import { SKILL_CATEGORIES, Skill } from '@/constants/skillsList'
import { cn } from '@/lib/cn'
import { CSSProperties, FC } from 'react'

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

const CUT_CORNER =
	'[clip-path:polygon(var(--cut)_0,100%_0,100%_100%,0_100%,0_var(--cut))]'

type PropsType = {
	skills: Skill[]
}

const SkillsList: FC<PropsType> = ({ skills }) => (
	<div className='relative mx-auto max-w-[60rem]'>
		<div className='relative z-0 p-8 [--cut:56px] sm:p-16'>
			<div
				aria-hidden='true'
				className={cn(
					'absolute inset-0 -z-10 bg-white/10 backdrop-blur-[24px] backdrop-saturate-[1.4]',
					CUT_CORNER
				)}
			/>
			<div
				aria-hidden='true'
				className={cn(
					'absolute inset-px -z-10 bg-zinc-950/60 [--cut:calc(56px-0.586px)]',
					CUT_CORNER
				)}
			/>
			<ul
				className='flex flex-wrap items-start justify-center gap-x-6 gap-y-3 sm:gap-x-10 sm:gap-y-6 md:gap-x-12 md:gap-y-8'
				aria-label='Technologies and tools'
			>
				{skills.map(({ name, category }, index) => (
					<li
						key={name}
						style={getFloatStyle(index)}
						className={cn(
							'animate-skill-float whitespace-nowrap motion-reduce:animate-none bg-background-color/40 font-mono text-lg font-light tracking-tight will-change-transform sm:text-3xl md:text-4xl',
							SKILL_CATEGORIES[category].textClassName
						)}
					>
						{name}
					</li>
				))}
			</ul>
		</div>
		<div className='absolute -bottom-14 -right-8 z-20 hidden h-20 w-20 sm:-bottom-20 sm:-right-16 sm:block sm:h-36 sm:w-36 lg:h-44 lg:w-44'>
			<div className='animate-bob-fast'>
				<BackgroundGeometricShape
					variant='4'
					className='h-full w-full'
				/>
			</div>
		</div>
	</div>
)

export default SkillsList
