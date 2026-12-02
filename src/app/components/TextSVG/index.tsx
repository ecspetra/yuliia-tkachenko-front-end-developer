import { useColorScheme } from '@/context/ColorSchemeContext'
import { FC, useEffect, useRef, useState } from 'react'

type PropsType = {
	text: string
}

const RESIZE_DEBOUNCE_MS = 300

const TextSVG: FC<PropsType> = ({ text }) => {
	const { getColor } = useColorScheme()
	const textRef = useRef<SVGTextElement>(null)
	const [size, setSize] = useState({ width: 0, height: 0 })

	useEffect(() => {
		let isActive = true
		let timeoutId: number | undefined

		const measure = () => {
			if (isActive && textRef.current) {
				const { width, height } = textRef.current.getBBox()
				setSize({ width, height })
			}
		}

		const handleResize = () => {
			window.clearTimeout(timeoutId)
			timeoutId = window.setTimeout(measure, RESIZE_DEBOUNCE_MS)
		}

		measure()
		document.fonts?.ready.then(measure)
		window.addEventListener('resize', handleResize)

		return () => {
			isActive = false
			window.clearTimeout(timeoutId)
			window.removeEventListener('resize', handleResize)
		}
	}, [text])

	return (
		<>
			<span className='sr-only'>{text}</span>
			<svg
				aria-hidden='true'
				focusable='false'
				xmlns='http://www.w3.org/2000/svg'
				className='inline-block h-full'
				width={size.width}
				height={size.height}
			>
				<text
					ref={textRef}
					x='50%'
					y='55%'
					dominantBaseline='middle'
					textAnchor='middle'
					fill={getColor('two')}
				>
					{text}
				</text>
			</svg>
		</>
	)
}

export default TextSVG
