import Title from '@/app/components/Title'
import { cn } from '@/lib/cn'
import { FC, ReactNode } from 'react'

type PropsType = {
	kicker?: string
	title: ReactNode
	className?: string
	kickerClassName?: string
	titleClassName?: string
}

const SectionHeading: FC<PropsType> = ({
	kicker,
	title,
	className,
	kickerClassName,
	titleClassName,
}) => (
	<div className={cn('relative z-40 text-center', className)}>
		{kicker && (
			<Title variant='kicker' className={kickerClassName}>
				{kicker}
			</Title>
		)}
		<Title className={titleClassName}>{title}</Title>
	</div>
)

export default SectionHeading
