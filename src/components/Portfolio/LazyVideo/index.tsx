import { FC, useEffect, useRef, useState } from 'react'

type PropsType = {
	src: string
	poster: string
	className?: string
	label: string
}

// Loads the video only when it gets close to the viewport, plays it only
// while visible, and keeps the static poster for users who prefer reduced motion.
const LazyVideo: FC<PropsType> = ({ src, poster, className, label }) => {
	const videoRef = useRef<HTMLVideoElement>(null)
	const [isSourceLoaded, setIsSourceLoaded] = useState(false)
	const [isVisible, setIsVisible] = useState(false)

	useEffect(() => {
		const video = videoRef.current
		if (!video) return

		const prefersReducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		).matches
		if (prefersReducedMotion) return

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) setIsSourceLoaded(true)
				setIsVisible(entry.isIntersecting)
			},
			{ rootMargin: '200px 0px', threshold: 0.1 }
		)

		observer.observe(video)
		return () => observer.disconnect()
	}, [])

	useEffect(() => {
		const video = videoRef.current
		if (!video || !isSourceLoaded) return

		if (isVisible) {
			video.play().catch(() => {})
		} else {
			video.pause()
		}
	}, [isSourceLoaded, isVisible])

	return (
		<video
			ref={videoRef}
			className={className}
			src={isSourceLoaded ? src : undefined}
			poster={poster}
			aria-label={label}
			muted
			loop
			playsInline
			autoPlay={isSourceLoaded}
			preload='none'
		/>
	)
}

export default LazyVideo
