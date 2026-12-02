import TextSVG from '@/app/components/TextSVG'
import { cn } from '@/lib/cn'
import { ElementType, ReactNode, forwardRef } from 'react'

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
			'mb-4 text-base font-bold uppercase !leading-tight tracking-[4px] text-global-color-two-scheme-1',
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
} & (
	| { variant: 'kicker'; children: string }
	| { variant?: Exclude<TitleVariant, 'kicker'>; children: ReactNode }
)

const Title = forwardRef<HTMLHeadingElement, PropsType>(
	({ variant = 'section', as, className, children }, ref) => {
		const { tag, className: variantClassName } = VARIANTS[variant]
		const Component = as ?? tag

		return (
			<Component ref={ref} className={cn(variantClassName, className)}>
				{variant === 'kicker' ? (
					<TextSVG text={children as string} />
				) : (
					children
				)}
			</Component>
		)
	}
)

Title.displayName = 'Title'

export default Title
