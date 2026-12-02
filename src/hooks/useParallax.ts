import { DESKTOP_QUERY, gsap } from '@/lib/gsap'
import { RefObject, useEffect, useRef } from 'react'

export type ParallaxShape = {
	ref: RefObject<HTMLElement>
	x?: number
	y?: number
}

const useParallax = (triggerId: string, shapes: ParallaxShape[]) => {
	const shapesRef = useRef(shapes)
	shapesRef.current = shapes

	useEffect(() => {
		const mm = gsap.matchMedia()
		const getTargets = () =>
			shapesRef.current.filter(({ ref }) => ref.current)

		mm.add(DESKTOP_QUERY, () => {
			getTargets().forEach(({ ref, x = 0, y = 0 }) => {
				const element = ref.current!

				gsap.set(element, { autoAlpha: 0 })
				gsap.to(element, {
					x,
					y,
					scrollTrigger: {
						trigger: `#${triggerId}`,
						start: 'top bottom',
						end: 'bottom top',
						scrub: 1,
						onToggle: ({ isActive }) =>
							gsap.to(element, { autoAlpha: isActive ? 1 : 0 }),
					},
				})
			})
		})

		mm.add(`not all and ${DESKTOP_QUERY}`, () => {
			getTargets().forEach(({ ref }) =>
				gsap.set(ref.current, { autoAlpha: 1, x: 0, y: 0 })
			)
		})

		return () => mm.revert()
	}, [triggerId])
}

export default useParallax
