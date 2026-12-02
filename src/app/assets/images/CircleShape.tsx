import { useColorScheme } from '@/context/ColorSchemeContext'
import { cn } from '@/lib/cn'
import { FC } from 'react'

type PropsType = {
	className?: string
	isBlurred?: boolean
}

const CircleShape: FC<PropsType> = ({ className, isBlurred = false }) => {
	const { getColor } = useColorScheme()

	return (
		<svg
			aria-hidden='true'
			focusable='false'
			xmlns='http://www.w3.org/2000/svg'
			shapeRendering='geometricPrecision'
			viewBox='0 0 300 300'
			className={cn(
				'rounded-full',
				isBlurred && 'backdrop-blur-md',
				className
			)}
		>
			<circle
				cx='150'
				cy='150'
				r='150'
				fill={isBlurred ? '#ffffff' : getColor('two')}
				opacity={isBlurred ? 0.2 : 1}
			/>
		</svg>
	)
}

export default CircleShape
