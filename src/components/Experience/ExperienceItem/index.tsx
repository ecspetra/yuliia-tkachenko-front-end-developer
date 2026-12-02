import BackgroundSvgFill from '@/app/assets/images/BackgroundSvgFill'
import TechStackList from '@/components/TechStackList'
import { Experience } from '@/constants/experienceList'
import { FC } from 'react'

type PropsType = {
	experience: Experience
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
	<article className='relative z-40 grid grid-cols-1 gap-y-8 border-t border-zinc-700 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16 lg:py-16'>
		<div className='self-start lg:sticky lg:top-24'>
			<h3 className='mb-8 text-[clamp(2.5rem,5vw,4rem)] font-semibold !leading-tight tracking-[-0.02em] [overflow-wrap:anywhere] [text-wrap:balance] sm:text-4xl 2xl:mb-12 2xl:text-5xl'>
				{company}
			</h3>
			<span className='relative mb-5 block h-0.5 w-16'>
				<BackgroundSvgFill />
			</span>
			<p className='mb-1 font-mono text-[0.9375rem] tabular-nums text-zinc-400'>
				{date}
			</p>
			<p className='text-base'>{country}</p>
		</div>
		<div>
			<p className='mb-6 mt-2 text-lg font-bold uppercase leading-snug tracking-[0.25em] text-global-color-two-scheme-1'>
				{job}
			</p>
			{description && (
				<p className='mb-8 max-w-[40ch] text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.45] [text-wrap:pretty]'>
					{description}
				</p>
			)}
			{responsibilities && (
				<ul className='mb-10 max-w-[68ch] text-base leading-[1.65] text-zinc-400'>
					{responsibilities.map(item => (
						<li
							key={item}
							className='border-t border-zinc-800 py-3 first:border-t-0 first:pt-0'
						>
							{item}
						</li>
					))}
				</ul>
			)}
			{techStack && (
				<TechStackList label='Tech stack' techStack={techStack} />
			)}
		</div>
	</article>
)

export default ExperienceItem
