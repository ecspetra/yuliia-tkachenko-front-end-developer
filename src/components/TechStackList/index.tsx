import { SKILL_CATEGORIES, getSkillCategory } from '@/constants/skillsList'
import { cn } from '@/lib/cn'
import { FC } from 'react'

type PropsType = {
	techStack: string[]
	label?: string
	className?: string
	justify?: 'start' | 'center'
}

const TechStackList: FC<PropsType> = ({
	techStack,
	label,
	className,
	justify = 'start',
}) => (
	<div className={className}>
		{label && <p className='mb-2 text-base'>{label}</p>}
		<ul
			className={cn(
				'flex flex-wrap items-baseline gap-x-4 gap-y-1',
				justify === 'start'
					? 'justify-start'
					: 'justify-center lg:justify-start'
			)}
			aria-label={label ?? 'Technologies used'}
		>
			{techStack.map(item => (
				<li
					key={item}
					className={cn(
						"whitespace-nowrap font-mono text-base font-light tracking-tight after:text-zinc-600 after:content-[','] last:after:content-none",
						SKILL_CATEGORIES[getSkillCategory(item)].textClassName
					)}
				>
					{item}
				</li>
			))}
		</ul>
	</div>
)

export default TechStackList
