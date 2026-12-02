import { cn } from '@/lib/cn'
import { FC, ReactNode } from 'react'

type PropsType = {
	id: string
	children: ReactNode
	className?: string
	containerClassName?: string
	isNarrow?: boolean
	background?: ReactNode
}

const Section: FC<PropsType> = ({
	id,
	children,
	className,
	containerClassName,
	isNarrow = false,
	background,
}) => (
	<section
		id={id}
		className={cn('relative w-screen overflow-hidden', className)}
	>
		{background}
		<div
			className={cn(
				'container mx-auto px-6',
				isNarrow && 'xl:max-w-6xl',
				containerClassName
			)}
		>
			{children}
		</div>
	</section>
)

export default Section
