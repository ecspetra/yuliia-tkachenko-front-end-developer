import BackgroundSvgFill from '@/app/assets/images/BackgroundSvgFill'
import RadialGradientCircle from '@/app/assets/images/RadialGradientCircle'
import { EXTERNAL_LINK_PROPS } from '@/constants/links'
import { cn } from '@/lib/cn'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FC, ReactNode } from 'react'

export type ButtonVariant =
	| 'primary'
	| 'secondary'
	| 'icon-accent'
	| 'icon-light'

type PropsType = {
	variant?: ButtonVariant
	children?: ReactNode
	icon?: IconProp
	href?: string
	download?: string
	onClick?: () => void
	ariaLabel?: string
	className?: string
}

const PILL_HOVER_FILL =
	'after:pointer-events-none after:absolute after:top-full after:h-14 after:w-14 after:rounded-full after:opacity-0 after:duration-300 group-hover:after:top-1/2 group-hover:after:-translate-y-1/2 group-hover:after:opacity-100'

const VARIANT_CLASSNAMES: Record<ButtonVariant, string> = {
	primary: cn(
		'flex h-14 w-full items-center justify-center overflow-hidden rounded-[32px] px-6 py-4 text-sm text-zinc-950 group-hover:scale-110 group-hover:text-white sm:text-base lg:w-fit 2xl:text-lg',
		PILL_HOVER_FILL,
		'after:bg-zinc-900 group-hover:after:h-[calc(100%-4px)] group-hover:after:w-[calc(100%-4px)]'
	),
	secondary: cn(
		'flex h-14 w-full items-center justify-center overflow-hidden rounded-[32px] border-2 border-zinc-700 bg-zinc-800 px-6 py-4 text-sm group-hover:scale-110 group-hover:border-white group-hover:text-zinc-950 sm:text-base lg:w-fit 2xl:text-lg',
		PILL_HOVER_FILL,
		'after:bg-white group-hover:after:h-[calc(100%+2px)] group-hover:after:w-[calc(100%+2px)]'
	),
	'icon-accent':
		'flex h-14 w-14 items-center justify-center rounded-full bg-zinc-950 text-2xl group-hover:scale-110 group-hover:text-zinc-950 sm:h-16 sm:w-16',
	'icon-light':
		'flex h-14 w-14 items-center justify-center rounded-full border-2 border-transparent bg-zinc-800 text-xl after:pointer-events-none after:absolute after:left-1/2 after:top-1/2 after:h-0 after:w-0 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-white after:duration-300 group-hover:scale-110 group-hover:border-white group-hover:text-zinc-950 group-hover:after:h-full group-hover:after:w-full sm:h-12 sm:w-12',
}

const isPill = (variant: ButtonVariant) =>
	variant === 'primary' || variant === 'secondary'

const Button: FC<PropsType> = ({
	variant = 'primary',
	children,
	icon,
	href,
	download,
	onClick,
	ariaLabel,
	className,
}) => {
	const isPrimary = variant === 'primary'
	const hasGradientFill = isPrimary || variant === 'icon-accent'

	const wrapperClassName = cn(
		'group relative block w-full outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 sm:w-fit',
		isPill(variant) ? 'rounded-[32px]' : 'rounded-full'
	)

	const content = (
		<>
			{isPill(variant) && (
				<RadialGradientCircle
					color='two'
					className='pointer-events-none absolute top-[calc(50%+10px)] h-full w-full -translate-y-1/2 scale-x-[6] scale-y-[4] opacity-0 duration-700 group-hover:top-[calc(50%+40px)] group-hover:scale-x-[7] group-hover:scale-y-[5] group-hover:opacity-20'
				/>
			)}
			<span
				className={cn(
					'relative cursor-pointer font-bold duration-300',
					VARIANT_CLASSNAMES[variant],
					className
				)}
			>
				{hasGradientFill && (
					<BackgroundSvgFill
						borderRadius={isPrimary ? 30 : 32}
						className={
							isPrimary
								? undefined
								: 'scale-0 duration-300 group-hover:scale-100'
						}
					/>
				)}
				{children && (
					<span className='relative z-20 duration-300'>
						{children}
					</span>
				)}
				{icon && (
					<FontAwesomeIcon
						icon={icon}
						className={cn('relative z-20 size-5', {
							'ml-2 group-hover:ml-7': children,
							'duration-300 group-hover:h-7 group-hover:w-7':
								isPill(variant),
						})}
					/>
				)}
			</span>
		</>
	)

	if (!href) {
		return (
			<button
				type='button'
				className={wrapperClassName}
				onClick={onClick}
				aria-label={ariaLabel}
			>
				{content}
			</button>
		)
	}

	return (
		<a
			href={href}
			download={download}
			className={wrapperClassName}
			onClick={onClick}
			aria-label={ariaLabel}
			{...(download ? {} : EXTERNAL_LINK_PROPS)}
		>
			{content}
		</a>
	)
}

export default Button
