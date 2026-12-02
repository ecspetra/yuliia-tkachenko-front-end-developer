import BackgroundSvgFill from '@/app/assets/images/BackgroundSvgFill'
import ZoomIndicator from '@/app/components/ZoomIndicator'
import { EXTERNAL_LINK_PROPS } from '@/constants/links'
import { DesignProject } from '@/constants/projectsList'
import useScrollReveal from '@/hooks/useScrollReveal'
import Image from 'next/image'
import { FC, useRef } from 'react'

type PropsType = {
	project: DesignProject
	index: number
}

const PortfolioUIUXDesignItem: FC<PropsType> = ({
	project: { title, fullSizeSrc, thumbnailSrc },
	index,
}) => {
	const itemRef = useRef<HTMLDivElement>(null)
	useScrollReveal(itemRef, { offsetY: 300, duration: 2, delay: index * 0.5 })

	return (
		<div
			ref={itemRef}
			className='relative z-10 aspect-[300/647] w-full overflow-hidden rounded-xl bg-zinc-800 sm:rounded-3xl'
		>
			<a
				href={fullSizeSrc}
				{...EXTERNAL_LINK_PROPS}
				className='group relative block h-full w-full rounded-xl outline-none focus-visible:border-[6px] focus-visible:border-white sm:rounded-3xl'
			>
				<BackgroundSvgFill
					borderRadius={24}
					isWithGradient={false}
					opacity={10}
					className='z-10 scale-0 duration-300 group-hover:scale-125'
				/>
				<ZoomIndicator />
				<span className='absolute bottom-0 left-1/2 z-20 h-0.5 w-0 -translate-x-1/2 duration-300 group-hover:w-8'>
					<BackgroundSvgFill />
				</span>
				<Image
					className='h-full w-full rounded-xl object-cover mix-blend-luminosity sm:rounded-3xl'
					src={thumbnailSrc}
					alt={`${title} (opens full-size design)`}
					fill
					sizes='(min-width: 672px) 220px, 30vw'
				/>
			</a>
		</div>
	)
}

export default PortfolioUIUXDesignItem
