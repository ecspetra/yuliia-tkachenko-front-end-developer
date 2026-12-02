export const SECTION_IDS = {
	top: 'top-banner',
	summary: 'summary',
	skills: 'skills',
	experience: 'experience',
	education: 'education',
	portfolio: 'portfolio',
	designPortfolio: 'portfolio-designer',
	resume: 'resume',
} as const

export type NavLink = { label: string; id: string }

export const NAV_LINKS: NavLink[] = [
	{ label: 'Summary', id: SECTION_IDS.summary },
	{ label: 'Skills', id: SECTION_IDS.skills },
	{ label: 'Experience', id: SECTION_IDS.experience },
	{ label: 'Education', id: SECTION_IDS.education },
	{ label: 'Portfolio', id: SECTION_IDS.portfolio },
	{ label: 'Resume', id: SECTION_IDS.resume },
]
