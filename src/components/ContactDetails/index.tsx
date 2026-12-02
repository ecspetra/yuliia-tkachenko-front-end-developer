import { Contact } from '@/constants/contactsList'
import { cn } from '@/lib/cn'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FC } from 'react'

type PropsType = {
	contacts: Contact[]
	variant?: 'labeled' | 'inline'
	className?: string
}

const LINK_CLASSNAME =
	'rounded-sm underline decoration-transparent outline-none duration-300 hover:text-white hover:decoration-current focus-visible:text-white focus-visible:decoration-current focus-visible:ring-1 focus-visible:ring-white'

const ContactValue: FC<{ contact: Contact }> = ({
	contact: { href, value },
}) =>
	href ? (
		<a href={href} className={LINK_CLASSNAME}>
			{value}
		</a>
	) : (
		<>{value}</>
	)

const ContactDetails: FC<PropsType> = ({
	contacts,
	variant = 'labeled',
	className,
}) => {
	if (variant === 'inline') {
		return (
			<div
				className={cn(
					'flex flex-col items-center justify-start text-base text-zinc-400 sm:flex-row',
					className
				)}
			>
				{contacts.map((contact, idx) => (
					<p key={contact.title}>
						<ContactValue contact={contact} />
						{idx !== contacts.length - 1 && (
							<span
								aria-hidden='true'
								className='mx-4 hidden sm:inline-block'
							>
								|
							</span>
						)}
					</p>
				))}
			</div>
		)
	}

	return (
		<div className={cn('text-base', className)}>
			{contacts.map(contact => (
				<p
					key={contact.title}
					className='mb-2 flex items-center justify-center lg:justify-start'
				>
					<FontAwesomeIcon
						icon={contact.icon}
						className='mr-2 size-4'
					/>
					<span className='mr-2 font-semibold'>{contact.title}:</span>
					<ContactValue contact={contact} />
				</p>
			))}
		</div>
	)
}

export default ContactDetails
