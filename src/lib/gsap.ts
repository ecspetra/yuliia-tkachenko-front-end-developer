import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger)
}

export const DESKTOP_QUERY = '(min-width: 1024px)'

export { gsap, ScrollTrigger }
