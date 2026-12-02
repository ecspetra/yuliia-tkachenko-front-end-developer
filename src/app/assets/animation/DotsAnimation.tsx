import { cn } from '@/lib/cn'
import { FC, useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'

type PropsType = {
	className?: string
}

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg'
const DOTS_COUNT = 50
const CANVAS_SIZE = 1200

const random = (max = 1) => Math.random() * max

const generateRandomPath = () => {
	const [x1, y1, x2, y2, x3, y3] = Array.from({ length: 6 }, () =>
		random(CANVAS_SIZE)
	)

	return `M${x1},${y1} C${x1 - 50},${y1 + 50} ${x2 + 50},${
		y2 - 50
	} ${x2},${y2} C${x2 - 50},${y2 + 50} ${x3 + 50},${y3 - 50} ${x3},${y3} z`
}

const createCircle = (index: number) => {
	const circle = document.createElementNS(SVG_NAMESPACE, 'circle')
	circle.setAttribute('r', String(random() + 1))
	circle.setAttribute(
		'fill',
		index % 2 === 0 ? 'rgb(var(--background-color))' : 'white'
	)
	circle.setAttribute('opacity', String(random()))

	const animateMotion = document.createElementNS(
		SVG_NAMESPACE,
		'animateMotion'
	)
	animateMotion.setAttribute('dur', '30s')
	animateMotion.setAttribute('repeatCount', 'indefinite')
	animateMotion.setAttribute('path', generateRandomPath())

	circle.appendChild(animateMotion)

	return circle
}

const DotsAnimation: FC<PropsType> = ({ className }) => {
	const svgRef = useRef<SVGSVGElement>(null)
	const { ref, inView } = useInView()

	useEffect(() => {
		const svg = svgRef.current

		if (!svg || !inView) {
			return
		}

		svg.replaceChildren(
			...Array.from({ length: DOTS_COUNT }, (_, idx) => createCircle(idx))
		)

		const timeoutId = window.setTimeout(() => {
			svg.querySelectorAll<SVGAnimationElement>('animateMotion').forEach(
				animateMotion => animateMotion.beginElement()
			)
		}, 100)

		return () => {
			window.clearTimeout(timeoutId)
			svg.replaceChildren()
		}
	}, [inView])

	return (
		<div
			ref={ref}
			aria-hidden='true'
			className={cn(
				'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
				className
			)}
		>
			<svg
				ref={svgRef}
				xmlns='http://www.w3.org/2000/svg'
				viewBox={`0 0 ${CANVAS_SIZE + 10} ${CANVAS_SIZE + 10}`}
				width={CANVAS_SIZE}
				height={CANVAS_SIZE}
			/>
		</div>
	)
}

export default DotsAnimation
