export type SkillCategory = 'markup' | 'frontend' | 'backend' | 'database' | 'tools'

export type Skill = {
	name: string
	category: SkillCategory
}

export const SKILL_CATEGORIES: Record<
	SkillCategory,
	{ label: string; textClassName: string }
> = {
	markup: {
		label: 'markup',
		textClassName: 'text-[#fff0a8]',
	},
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
	{ name: 'HTML', category: 'markup' },
	{ name: 'CSS', category: 'markup' },
	{ name: 'SASS', category: 'markup' },
	{ name: 'Tailwind', category: 'markup' },
	{ name: 'Bootstrap', category: 'markup' },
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

const EXTRA_TECH_CATEGORIES: Record<string, SkillCategory> = {
	SCSS: 'frontend',
	'TanStack Query': 'frontend',
	'Radix UI': 'frontend',
	'React Scroll Parallax': 'frontend',
	Zustand: 'frontend',
	Firebase: 'database',
}

const SKILL_CATEGORY_BY_NAME = new Map(
	SKILLS_LIST.map(({ name, category }) => [name.toLowerCase(), category])
)

export const getSkillCategory = (name: string): SkillCategory =>
	SKILL_CATEGORY_BY_NAME.get(name.toLowerCase()) ??
	EXTRA_TECH_CATEGORIES[name] ??
	(/\bAPI\b/.test(name) ? 'backend' : 'frontend')
