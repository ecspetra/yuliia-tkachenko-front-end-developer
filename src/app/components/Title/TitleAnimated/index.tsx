import BackgroundSvgFill from '@/app/assets/images/BackgroundSvgFill'
import Title from '@/app/components/Title'
import useTextAnimation from '@/hooks/useTextAnimation'
import { FC, ReactNode, forwardRef, useRef } from 'react'

const Underlined = forwardRef<HTMLSpanElement, { children: ReactNode }>(
	({ children }, ref) => (
		<span className='relative'>
			<span ref={ref} className='invisible'>
				{children}
			</span>
			<span className='animate-grow-x absolute bottom-0 left-0 block h-0.5 w-full'>
				<BackgroundSvgFill />
			</span>
		</span>
	)
)

Underlined.displayName = 'Underlined'

const TitleAnimated: FC = () => {
	const greetingRef = useRef<HTMLSpanElement>(null)
	const firstNameRef = useRef<HTMLSpanElement>(null)
	const lastNameRef = useRef<HTMLSpanElement>(null)

	useTextAnimation([greetingRef, firstNameRef, lastNameRef])

	return (
		<Title variant='display' className='text-center lg:text-left'>
			<span ref={greetingRef} className='invisible mr-4 text-zinc-400'>
				Hi! I&apos;m
			</span>
			<Underlined ref={firstNameRef}>Yuliia</Underlined>
			<br />
			<Underlined ref={lastNameRef}>Tkachenko.</Underlined>
		</Title>
	)
}

export default TitleAnimated
