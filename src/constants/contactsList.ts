import {
	LINK_TO_GITHUB_PROFILE,
	LINK_TO_INSTAGRAM_PROFILE,
	LINK_TO_LINKEDIN_PROFILE,
	LINK_TO_TELEGRAM_PROFILE,
} from '@/constants/links'
import { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
	faGithub,
	faInstagram,
	faLinkedinIn,
} from '@fortawesome/free-brands-svg-icons'
import {
	faEnvelope,
	faHouse,
	faPaperPlane,
	faPhoneVolume,
} from '@fortawesome/free-solid-svg-icons'

export type Contact = {
	icon: IconDefinition
	title: string
	value: string
	href?: string
}

export type SocialLink = {
	icon: IconDefinition
	title: string
	link: string
}

const EMAIL = 'ecspetra@gmail.com'

export const ADDRESS_CONTACT: Contact = {
	icon: faHouse,
	title: 'Address',
	value: 'Vancouver, BC, Canada',
}

export const PHONE_CONTACT: Contact = {
	icon: faPhoneVolume,
	title: 'Phone',
	value: '+1 (778) 957 63 12',
}

export const EMAIL_CONTACT: Contact = {
	icon: faEnvelope,
	title: 'Email',
	value: EMAIL,
	href: `mailto:${EMAIL}`,
}

export const CONTACTS_LIST: Contact[] = [
	ADDRESS_CONTACT,
	PHONE_CONTACT,
	EMAIL_CONTACT,
]

export const SOCIAL_LINKS_LIST: SocialLink[] = [
	{ icon: faGithub, title: 'GitHub', link: LINK_TO_GITHUB_PROFILE },
	{ icon: faLinkedinIn, title: 'LinkedIn', link: LINK_TO_LINKEDIN_PROFILE },
	{ icon: faPaperPlane, title: 'Telegram', link: LINK_TO_TELEGRAM_PROFILE },
	{ icon: faInstagram, title: 'Instagram', link: LINK_TO_INSTAGRAM_PROFILE },
]
