import { useColorScheme } from '@/context/ColorSchemeContext'
import { cn } from '@/lib/cn'
import { ElementType, FC, ReactNode, forwardRef } from 'react'

const VARIANTS = {
	display: {
		tag: 'h1',
		className: 'mb-8 text-5xl font-bold sm:text-7xl 2xl:mb-12 2xl:text-8xl',
	},
	section: {
		tag: 'h2',
		className:
			'mb-8 text-3xl font-semibold !leading-tight sm:text-4xl 2xl:mb-12 2xl:text-5xl',
	},
	kicker: {
		tag: 'p',
		className:
			'mb-4 text-base font-bold uppercase !leading-tight tracking-[4px]',
	},
	subtitle: {
		tag: 'h3',
		className:
			'text-lg font-bold uppercase !leading-tight tracking-[4px] sm:text-xl',
	},
} satisfies Record<string, { tag: ElementType; className: string }>

export type TitleVariant = keyof typeof VARIANTS

type PropsType = {
	className?: string
	as?: ElementType
	variant?: TitleVariant
	children: ReactNode
}

const SchemeColorText: FC<{ children: ReactNode }> = ({ children }) => {
	const { getColor } = useColorScheme()

	return (
		<span
			className='transition-colors duration-[4s] ease-in-out'
			style={{ color: getColor('two') }}
		>
			{children}
		</span>
	)
}

const Title = forwardRef<HTMLHeadingElement, PropsType>(
	({ variant = 'section', as, className, children }, ref) => {
		const { tag, className: variantClassName } = VARIANTS[variant]
		const Component = as ?? tag

		return (
			<Component ref={ref} className={cn(variantClassName, className)}>
				{variant === 'kicker' ? (
					<SchemeColorText>{children}</SchemeColorText>
				) : (
					children
				)}
			</Component>
		)
	}
)

Title.displayName = 'Title'

export default Title
