import { useCallback, useEffect, useState } from 'react'

const DESKTOP_QUERY = '(min-width: 768px)'

const useMobileMenu = () => {
	const [isOpen, setIsOpen] = useState(false)

	const toggle = useCallback(() => setIsOpen(prev => !prev), [])
	const close = useCallback(() => setIsOpen(false), [])

	useEffect(() => {
		const mediaQuery = window.matchMedia(DESKTOP_QUERY)
		const handleChange = ({ matches }: MediaQueryListEvent) => {
			if (matches) {
				close()
			}
		}

		mediaQuery.addEventListener('change', handleChange)

		return () => mediaQuery.removeEventListener('change', handleChange)
	}, [close])

	useEffect(() => {
		if (!isOpen) {
			return
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				close()
			}
		}

		document.body.style.overflow = 'hidden'
		document.addEventListener('keydown', handleKeyDown)

		return () => {
			document.body.style.overflow = ''
			document.removeEventListener('keydown', handleKeyDown)
		}
	}, [isOpen, close])

	return { isOpen, toggle, close }
}

export default useMobileMenu
