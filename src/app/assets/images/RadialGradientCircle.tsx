import { ColorRole } from '@/constants/colorScheme'
import { useColorScheme } from '@/context/ColorSchemeContext'
import useSvgId from '@/hooks/useSvgId'
import { FC } from 'react'

type PropsType = {
	color: ColorRole
	className?: string
}

const STOPS = [
	{ offset: '0%', opacity: 1 },
	{ offset: '30%', opacity: 0.5 },
	{ offset: '40%', opacity: 0.3 },
	{ offset: '55%', opacity: 0.1 },
	{ offset: '65%', opacity: 0.02 },
]

const RadialGradientCircle: FC<PropsType> = ({ color, className }) => {
	const { getColor } = useColorScheme()
	const gradientId = useSvgId('glow')
	const stopColor = getColor(color)

	return (
		<svg
			aria-hidden='true'
			focusable='false'
			width={400}
			height={400}
			viewBox='0 0 400 400'
			className={className}
			xmlns='http://www.w3.org/2000/svg'
		>
			<defs>
				<radialGradient id={gradientId} cx='50%' cy='50%' r='50%'>
					{STOPS.map(({ offset, opacity }) => (
						<stop
							key={offset}
							offset={offset}
							style={{ stopColor, stopOpacity: opacity }}
						/>
					))}
					<stop
						offset='70%'
						style={{ stopColor: 'transparent', stopOpacity: 0 }}
					/>
				</radialGradient>
			</defs>
			<circle cx='50%' cy='50%' r='50%' fill={`url(#${gradientId})`} />
		</svg>
	)
}

export default RadialGradientCircle
