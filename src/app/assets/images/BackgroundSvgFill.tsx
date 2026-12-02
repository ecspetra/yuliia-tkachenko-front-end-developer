import { useColorScheme } from '@/context/ColorSchemeContext'
import useSvgId from '@/hooks/useSvgId'
import { cn } from '@/lib/cn'
import { FC } from 'react'

type PropsType = {
	borderRadius?: number
	opacity?: number
	className?: string
	isWithGradient?: boolean
}

const BackgroundSvgFill: FC<PropsType> = ({
	borderRadius = 0,
	opacity,
	className,
	isWithGradient = true,
}) => {
	const { getColor } = useColorScheme()
	const gradientId = useSvgId('fill')

	return (
		<svg
			aria-hidden='true'
			focusable='false'
			xmlns='http://www.w3.org/2000/svg'
			shapeRendering='geometricPrecision'
			className={cn(
				'pointer-events-none absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2',
				className
			)}
			style={
				opacity === undefined ? undefined : { opacity: opacity / 100 }
			}
		>
			{isWithGradient && (
				<defs>
					<linearGradient
						id={gradientId}
						x1='0%'
						y1='0%'
						x2='100%'
						y2='100%'
					>
						<stop
							offset='10%'
							style={{ stopColor: getColor('two') }}
						/>
						<stop
							offset='100%'
							style={{ stopColor: getColor('four') }}
						/>
					</linearGradient>
				</defs>
			)}
			<rect
				width='100%'
				height='100%'
				rx={borderRadius}
				fill={isWithGradient ? `url(#${gradientId})` : getColor('two')}
			/>
		</svg>
	)
}

export default BackgroundSvgFill
