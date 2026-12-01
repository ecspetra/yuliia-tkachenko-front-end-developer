export type SkillCategory = 'frontend' | 'backend' | 'database' | 'tools'

export type Skill = {
	name: string
	category: SkillCategory
}

export const SKILL_CATEGORIES: Record<
	SkillCategory,
	{ label: string; textClassName: string }
> = {
	frontend: {
		label: 'frontend',
		textClassName: 'text-[#bfe6ff]',
	},
	backend: {
		label: 'backend',
		textClassName: 'text-[#b9ffc9]',
	},
	database: {
		label: 'database',
		textClassName: 'text-[#ffbea8]',
	},
	tools: {
		label: 'tools',
		textClassName: 'text-[#e8d0ff]',
	},
}

export const SKILLS_LIST: Skill[] = [
	{ name: 'React', category: 'frontend' },
	{ name: 'JavaScript', category: 'frontend' },
	{ name: 'TypeScript', category: 'frontend' },
	{ name: 'Node.js', category: 'backend' },
	{ name: 'Express.js', category: 'backend' },
	{ name: 'Next.js', category: 'frontend' },
	{ name: 'Prisma ORM', category: 'database' },
	{ name: 'PostgreSQL', category: 'database' },
	{ name: 'Redux', category: 'frontend' },
	{ name: 'TanStack', category: 'frontend' },
	{ name: 'HTML', category: 'frontend' },
	{ name: 'CSS', category: 'frontend' },
	{ name: 'SASS', category: 'frontend' },
	{ name: 'Tailwind', category: 'frontend' },
	{ name: 'Bootstrap', category: 'frontend' },
	{ name: 'Zod', category: 'backend' },
	{ name: 'JQuery', category: 'frontend' },
	{ name: 'C#', category: 'backend' },
	{ name: 'Python', category: 'backend' },
	{ name: 'FastAPI', category: 'backend' },
	{ name: 'Django', category: 'backend' },
	{ name: 'Docker', category: 'tools' },
	{ name: 'Git', category: 'tools' },
	{ name: 'Claude Code', category: 'tools' },
	{ name: 'Postman', category: 'tools' },
	{ name: 'WordPress', category: 'tools' },
	{ name: 'JIRA', category: 'tools' },
	{ name: 'Figma', category: 'tools' },
]

// Technologies used in projects that are not listed in SKILLS_LIST
const EXTRA_TECH_CATEGORIES: Record<string, SkillCategory> = {
	SCSS: 'frontend',
	'TanStack Query': 'frontend',
	'Radix UI': 'frontend',
	'React Scroll Parallax': 'frontend',
	Zustand: 'frontend',
	Firebase: 'database',
}

export const getSkillCategory = (name: string): SkillCategory => {
	const skill = SKILLS_LIST.find(
		(item) => item.name.toLowerCase() === name.toLowerCase()
	)
	if (skill) return skill.category
	if (EXTRA_TECH_CATEGORIES[name]) return EXTRA_TECH_CATEGORIES[name]
	if (/\bAPI\b/.test(name)) return 'backend'
	return 'frontend'
}
