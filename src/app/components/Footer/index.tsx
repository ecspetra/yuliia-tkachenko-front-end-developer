import { EXTERNAL_LINK_PROPS, LINK_TO_REPOSITORY } from '@/constants/links'

const Footer = () => (
	<footer className='w-screen bg-zinc-950 p-4 text-center text-sm text-zinc-500'>
		<p className='mb-2'>Designed and developed by Yuliia Tkachenko, 2024</p>
		<a
			href={LINK_TO_REPOSITORY}
			{...EXTERNAL_LINK_PROPS}
			className='border-b border-b-zinc-500 duration-300 hover:text-white'
		>
			Link to repository
		</a>
	</footer>
)

export default Footer
