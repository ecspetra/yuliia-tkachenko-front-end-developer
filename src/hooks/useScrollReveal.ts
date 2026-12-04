import { ScrollTrigger, gsap } from '@/lib/gsap'
import { RefObject, useEffect } from 'react'

type Options = {
	offsetY?: number
	duration?: number
	delay?: number
}

const useScrollReveal = (
	ref: RefObject<HTMLElement | null>,
	{ offsetY = 200, duration = 1, delay = 0 }: Options = {}
) => {
	useEffect(() => {
		const element = ref.current

		if (!element) {
			return
		}

		const timeline = gsap
			.timeline({ paused: true })
			.fromTo(
				element,
				{ opacity: 0, y: offsetY },
				{ opacity: 1, y: 0, duration, delay }
			)

		const trigger = ScrollTrigger.create({
			trigger: element,
			start: 'top bottom',
			end: 'bottom center',
			toggleActions: 'play none none reverse',
			animation: timeline,
		})

		return () => {
			trigger.kill()
			timeline.kill()
		}
	}, [ref, offsetY, duration, delay])
}

export default useScrollReveal
