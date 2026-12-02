import BackgroundSvgFill from '@/app/assets/images/BackgroundSvgFill'
import MenuToggleButton from '@/app/components/MenuToggleButton'
import { NAV_LINKS, SECTION_IDS } from '@/constants/anchors'
import useActiveSection from '@/hooks/useActiveSection'
import useMobileMenu from '@/hooks/useMobileMenu'
import { cn } from '@/lib/cn'

const MENU_ID = 'header-menu'
const SECTION_ID_LIST = NAV_LINKS.map(({ id }) => id)

const Header = () => {
	const { activeId } = useActiveSection(SECTION_ID_LIST)
	const { isOpen, toggle, close } = useMobileMenu()

	return (
		<header className='fixed top-0 z-50 min-h-12 w-full border-b border-zinc-700 bg-zinc-900/85 backdrop-blur-lg'>
			<div className='container mx-auto flex items-end justify-between px-6 py-2 xl:py-4'>
				<a
					href={`#${SECTION_IDS.top}`}
					className='group -mb-4 pb-4 pr-4 duration-300'
				>
					<span className='relative block pl-4 !text-xs font-bold uppercase !leading-tight tracking-[4px] xl:!text-sm'>
						<span className='absolute bottom-0 left-0 h-10 w-0.5 duration-300 group-hover:-bottom-5 xl:h-14'>
							<BackgroundSvgFill />
						</span>
						Yuliia
						<br />
						Tkachenko
					</span>
				</a>
				<nav aria-label='Main' className='relative'>
					<MenuToggleButton
						isOpen={isOpen}
						onClick={toggle}
						controlsId={MENU_ID}
						className='md:hidden'
					/>
					<ul
						id={MENU_ID}
						className={cn(
							'fixed top-0 flex h-screen flex-col items-start justify-start bg-zinc-950 pt-16 text-zinc-400 [transition:width_2s,left_1s,visibility_1s]',
							'md:static md:h-auto md:!w-auto md:flex-row md:items-center md:justify-end md:bg-transparent md:p-0',
							isOpen
								? 'visible left-0 w-screen'
								: 'invisible left-full w-[20vw] md:visible'
						)}
					>
						{NAV_LINKS.map(({ label, id }) => {
							const isActive = id === activeId

							return (
								<li
									key={id}
									className='flex w-full md:-mb-2 xl:-mb-4'
								>
									<a
										href={`#${id}`}
										onClick={close}
										aria-current={
											isActive ? 'location' : undefined
										}
										className={cn(
											'group relative w-full px-6 py-4 duration-300 hover:text-white md:px-4 md:py-2 xl:py-4',
											isActive && 'text-white'
										)}
									>
										<span
											className={cn(
												'absolute bottom-0 left-6 h-0.5 w-0 duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2',
												isActive && '!w-full md:!w-4'
											)}
										>
											<BackgroundSvgFill />
										</span>
										{label}
									</a>
								</li>
							)
						})}
					</ul>
				</nav>
			</div>
		</header>
	)
}

export default Header
