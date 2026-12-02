import { useEffect, useState } from 'react'

const ACTIVATION_OFFSET = 200

const useActiveSection = (sectionIds: string[]) => {
	const [activeId, setActiveId] = useState<string | null>(null)
	const idsKey = sectionIds.join(',')

	useEffect(() => {
		const sections = idsKey
			.split(',')
			.map(id => document.getElementById(id))
			.filter((section): section is HTMLElement => Boolean(section))

		let frameId = 0

		const update = () => {
			frameId = 0
			const { scrollY } = window
			const current = sections.find(section => {
				const top = section.offsetTop - ACTIVATION_OFFSET
				return scrollY >= top && scrollY < top + section.offsetHeight
			})

			setActiveId(scrollY > 0 && current ? current.id : null)
		}

		const handleScroll = () => {
			if (!frameId) {
				frameId = window.requestAnimationFrame(update)
			}
		}

		update()
		window.addEventListener('scroll', handleScroll, { passive: true })

		return () => {
			window.cancelAnimationFrame(frameId)
			window.removeEventListener('scroll', handleScroll)
		}
	}, [idsKey])

	return { activeId }
}

export default useActiveSection
