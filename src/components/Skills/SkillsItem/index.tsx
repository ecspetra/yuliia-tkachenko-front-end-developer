import dynamic from 'next/dynamic'
import { FC } from 'react'

const BackgroundSvgFill = dynamic(
	() => import('@/app/assets/images/BackgroundSvgFill'),
	{ ssr: false }
)

type PropsType = {
	skills: string[]
}

const SkillsItem: FC<PropsType> = ({ skills }) => (
	<div className='skills-stage'>
		<BackgroundSvgFill borderRadius={0} />
		<ul className='skills-list' aria-label='Technologies and tools'>
			{skills.map(skill => (
				<li key={skill} className='skills-list__item'>
					{skill}
				</li>
			))}
		</ul>
	</div>
)

export default SkillsItem
