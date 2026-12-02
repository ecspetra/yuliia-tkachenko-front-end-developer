import BackgroundSvgFill from '@/app/assets/images/BackgroundSvgFill'
import { faMagnifyingGlassPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const ZoomIndicator = () => (
	<span
		aria-hidden='true'
		className='absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-zinc-950 opacity-0 duration-300 group-hover:opacity-100'
	>
		<BackgroundSvgFill borderRadius={32} />
		<FontAwesomeIcon
			className='relative z-20 size-5'
			icon={faMagnifyingGlassPlus}
		/>
	</span>
)

export default ZoomIndicator
