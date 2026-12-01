import TechStackList from '@/components/Portfolio/TechStackList'
import dynamic from 'next/dynamic'
import { FC } from 'react'
import Title from '@/app/components/Title'

const BackgroundSvgFill = dynamic(
	() => import('@/app/assets/images/BackgroundSvgFill'),
	{ ssr: false }
)

export type ExperienceItemType = {
	company: string
	country: string
	job: string
	date: string
	description?: string
	responsibilities?: string[]
	techStack?: string[]
}

type PropsType = {
	experience: ExperienceItemType
}

const ExperienceItem: FC<PropsType> = ({
	experience: {
		company,
		country,
		job,
		date,
		description,
		responsibilities,
		techStack,
	},
}) => (
	<div className='relative z-40 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-y-8 lg:gap-x-16 py-12 lg:py-16 border-t border-zinc-700'>
		<div className='lg:sticky lg:top-24 self-start'>
			<Title variant="h2" className='mb-6 font-semibold text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-[-0.02em] [overflow-wrap:anywhere] [text-wrap:balance]'>
				{company}
			</Title>
			<span className='block relative mb-5 w-16 h-0.5'>
				<BackgroundSvgFill borderRadius={0} />
			</span>
			<span className='block mb-1 font-mono text-[0.9375rem] text-zinc-400 tabular-nums'>
				{date}
			</span>
			<span className='block text-base'>{country}</span>
		</div>
		<div>
			<p className='mt-2 mb-6 font-bold text-global-color-two-scheme-1 text-lg uppercase leading-snug tracking-[0.25em]'>
				{job}
			</p>
			{description && (
				<p className='mb-8 max-w-[40ch] text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.45] [text-wrap:pretty]'>
					{description}
				</p>
			)}
			{responsibilities && (
				<ul className='mb-10 max-w-[68ch] text-zinc-400 text-base leading-[1.65]'>
					{responsibilities.map(item => (
						<li
							key={item}
							className='first:pt-0 py-3 border-zinc-800 first:border-t-0 border-t'
						>
							{item}
						</li>
					))}
				</ul>
			)}
			{techStack && (
				<TechStackList text='Tech stack' techStack={techStack} />
			)}
		</div>
	</div>
)

export default ExperienceItem
