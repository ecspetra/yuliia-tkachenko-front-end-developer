import { gsap } from '@/lib/gsap'
import { RefObject, useEffect, useRef } from 'react'
import SplitType from 'split-type'

const createCharsAnimation = (chars: HTMLElement[] | null) =>
	gsap.fromTo(
		chars,
		{ y: 100, opacity: 0 },
		{ y: 0, opacity: 1, stagger: 0.05, duration: 5, ease: 'power4.out' }
	)

const useTextAnimation = (refs: RefObject<HTMLElement>[]) => {
	const refsRef = useRef(refs)
	refsRef.current = refs

	useEffect(() => {
		const elements = refsRef.current.map(ref => ref.current)

		if (elements.some(element => !element)) {
			return
		}

		const targets = elements as HTMLElement[]
		const splitTexts = targets.map(
			element =>
				new SplitType(element, { types: 'chars', tagName: 'span' })
		)
		const timeline = gsap.timeline()

		splitTexts.forEach(({ chars }, idx) => {
			timeline.add(
				createCharsAnimation(chars),
				idx === 0 ? undefined : '-=4'
			)
		})

		targets.forEach(element => {
			element.style.visibility = 'visible'
		})

		const handleVisibilityChange = () => {
			if (!document.hidden) {
				timeline.restart()
			}
		}

		document.addEventListener('visibilitychange', handleVisibilityChange)

		return () => {
			document.removeEventListener(
				'visibilitychange',
				handleVisibilityChange
			)
			timeline.kill()
			splitTexts.forEach(splitText => splitText.revert())
		}
	}, [])
}

export default useTextAnimation
