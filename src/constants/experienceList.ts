export type Experience = {
	company: string
	country: string
	job: string
	date: string
	description?: string
	responsibilities?: string[]
	techStack?: string[]
}

export const EXPERIENCE_LIST: Experience[] = [
	{
		company: 'D3 Security',
		country: 'Vancouver, Canada',
		job: 'Software Engineer',
		date: '05.2024 — 11.2024',
		description:
			'Contributed to developing the D3 Smart SOAR platform to automate incident response and improve cybersecurity workflows.',
		responsibilities: [
			'Fixed 50+ bugs across multiple project modules, significantly improving product stability and performance',
			'Developed and launched 2 major features, enhancing core functionality and user engagement',
			'Implemented inline editing in data tables, boosting user efficiency and improving the overall user experience',
			'Utilized my UI/UX design expertise to enhance visuals and improve the logic and usability of 2 key project pages',
			'Refactored codebase on both frontend and backend, improving performance and reducing client-side processing time by 20%, while ensuring more predictable and reliable functionality',
		],
		techStack: [
			'React',
			'JavaScript',
			'C#',
			'SQL',
			'HTML',
			'SASS',
			'CSS',
			'JQuery Kendo UI',
			'Ant Design',
			'Git',
		],
	},
	{
		company: 'Swivl',
		country: 'Remote',
		job: 'Markup (Front End) Developer',
		date: '12.2021 — 08.2023',
		description:
			'Contributed to developing a productivity tool for improving focus and optimizing the learning experience.',
		responsibilities: [
			'Implemented 20+ reusable SCSS components that increased the development speed by half and improved code readability',
			'Developed the project interface with a responsive layout, ensuring 100% accessibility',
			'Played a proactive role in discussions aimed at improving the project',
			'Suggested the idea of images and SVG file compression that led to a 20% faster page load',
			'Developed 3 landing pages using React as a framework',
			'Created and maintained 10+ WordPress pages to enhance product sales',
			'Built 4 email templates for marketing campaigns',
		],
		techStack: ['React', 'TypeScript', 'HTML', 'SASS', 'Git', 'WordPress'],
	},
	{
		company: 'Kvadrosoft',
		country: 'Kyiv, Ukraine',
		job: 'Front End Developer',
		date: '08.2021 — 12.2021',
		description:
			'Worked on a high-loaded project with over 3 million monthly users.',
		responsibilities: [
			'Integrated SASS technology into the project to optimize style usage, resulting in more efficient and manageable markup implementation',
			'Refactored legacy styles and markup moving them into reusable Pug components, resulting in a significant decrease in code duplication',
			'Achieved a 30% performance improvement by optimizing complex CSS files, as reported by web-monitoring tools',
			'Developed 2 commercial advertising projects, 3 landing pages and a corporate wiki',
		],
		techStack: ['JavaScript', 'JQuery', 'HTML', 'CSS', 'SASS', 'Git'],
	},
	{
		company: 'Kvadrosoft',
		country: 'Mariupol, Ukraine',
		job: 'UI/UX Designer',
		date: '07.2017 — 02.2021',
		description:
			'Worked as UI/UX designer on a social network, created as a platform for famous book writers.',
		responsibilities: [
			'Developed design for 600+ banners, 20+ landing pages, 4 corporate websites, 10+ email templates',
			'Created an advertising project template, speeding up the development process by 80%',
		],
		techStack: ['Photoshop', 'Illustrator', 'Figma'],
	},
]

export const VOLUNTEER_EXPERIENCE: Experience = {
	company: 'Byte',
	country: 'Mariupol, Ukraine',
	job: 'Mentor',
	date: '01.2021 — 02.2021',
	description:
		'Provided mentorship at an IT school for children and developed instructional materials for introducing them to programming and UI/UX design.',
}
