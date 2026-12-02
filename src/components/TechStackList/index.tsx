import { SKILL_CATEGORIES, getSkillCategory } from '@/constants/skillsList'
import { cn } from '@/lib/cn'
import { FC } from 'react'

type PropsType = {
	techStack: string[]
	label?: string
	className?: string
}

const TechStackList: FC<PropsType> = ({ techStack, label, className }) => (
	<div className={className}>
		{label && <p className='mb-2 text-base'>{label}</p>}
		<ul
			className='flex flex-wrap items-baseline justify-[inherit] gap-x-4 gap-y-1'
			aria-label={label ?? 'Technologies used'}
		>
			{techStack.map(item => (
				<li
					key={item}
					className={cn(
						'whitespace-nowrap font-mono text-base font-light tracking-tight',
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
