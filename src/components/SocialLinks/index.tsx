import Button from '@/app/components/Button'
import { SOCIAL_LINKS_LIST } from '@/constants/contactsList'
import { cn } from '@/lib/cn'
import { FC } from 'react'

type PropsType = {
	variant?: 'icon-accent' | 'icon-light'
	isShowTitle?: boolean
	className?: string
}

const SocialLinks: FC<PropsType> = ({
	variant = 'icon-accent',
	isShowTitle = false,
	className,
}) => (
	<div className={cn('flex items-start justify-center gap-4', className)}>
		{SOCIAL_LINKS_LIST.map(({ title, link, icon }) => (
			<div
				key={title}
				className='flex flex-col items-center justify-start gap-4'
			>
				<Button
					variant={variant}
					href={link}
					icon={icon}
					ariaLabel={title}
				/>
				{isShowTitle && (
					<span
						aria-hidden='true'
						className='text-base tracking-[4px] text-zinc-400 [writing-mode:vertical-lr]'
					>
						{title}
					</span>
				)}
			</div>
		))}
	</div>
)

export default SocialLinks
