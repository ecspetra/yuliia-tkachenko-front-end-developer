import { cn } from '@/lib/cn'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FC } from 'react'

type PropsType = {
	isOpen: boolean
	onClick: () => void
	controlsId: string
	className?: string
}

const ICON_CLASSNAME =
	'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 duration-300'

const MenuToggleButton: FC<PropsType> = ({
	isOpen,
	onClick,
	controlsId,
	className,
}) => (
	<button
		type='button'
		aria-label={isOpen ? 'Close menu' : 'Open menu'}
		aria-expanded={isOpen}
		aria-controls={controlsId}
		onClick={onClick}
		className={cn(
			'relative z-40 h-8 w-8 cursor-pointer !text-2xl duration-300',
			className
		)}
	>
		<FontAwesomeIcon
			icon={faBars}
			className={cn(ICON_CLASSNAME, isOpen ? 'opacity-0' : 'opacity-100')}
		/>
		<FontAwesomeIcon
			icon={faXmark}
			className={cn(ICON_CLASSNAME, isOpen ? 'opacity-100' : 'opacity-0')}
		/>
	</button>
)

export default MenuToggleButton
