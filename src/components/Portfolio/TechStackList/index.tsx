import { SKILL_CATEGORIES, getSkillCategory } from '@/constants/skillsList'
import classNames from 'classnames'
import { FC } from 'react'

type PropsType = {
	techStack: string[]
	className?: string
	text?: string
}

const TechStackList: FC<PropsType> = ({ techStack, className, text = '' }) => (
	<div className={className}>
		{text && <span className='mb-2 text-base block'>{text}</span>}
		<ul
			className='flex flex-wrap justify-[inherit] items-baseline gap-x-4 gap-y-1'
			aria-label='Technologies used'
		>
			{techStack.map(item => (
				<li
					key={item}
					className={classNames(
						'font-mono font-light text-base tracking-tight whitespace-nowrap',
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
