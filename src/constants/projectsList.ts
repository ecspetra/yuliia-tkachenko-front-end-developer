import designPortfolioImage1 from '../../public/assets/images/design-portfolio-image-1.webp'
import designPortfolioImage2 from '../../public/assets/images/design-portfolio-image-2.webp'
import designPortfolioImage3 from '../../public/assets/images/design-portfolio-image-3.webp'

export type FrontEndProject = {
	title: string
	description: string
	repositoryLink?: string
	previewLink?: string
	techStack: string[]
	image: string
	video?: string
	notes?: string
}

export type DesignProject = {
	title: string
	fullSizeSrc: string
	thumbnailSrc: string
}

export const FRONT_END_DEVELOPER_PROJECTS_LIST: FrontEndProject[] = [
	{
		title: 'GradedReaders',
		description:
			'A web app for reading public-domain classics adapted to your language level. Choose a book, adjust its difficulty (A1–C2), and save words with sentence context for review.',
		repositoryLink: 'https://github.com/ecspetra/graded-readers',
		previewLink: 'https://graded-readers.yuliia-tkachenko.dev/',
		techStack: [
			'React',
			'TypeScript',
			'TanStack Query',
			'Zustand',
			'FastAPI',
			'Python',
			'SQLAlchemy',
			'PostgreSQL',
			'Radix UI',
			'Tailwind',
			'SCSS',
			'Formik',
			'Docker',
		],
		image: '/assets/videos/gradedreaders-poster.jpg',
		video: '/assets/videos/gradedreaders.mp4',
		notes: 'Still in active development',
	},
	{
		title: 'Weather App',
		description:
			'A responsive weather app providing real-time forecasts based on your location, with the ability to search and switch between cities worldwide.',
		repositoryLink: 'https://github.com/ecspetra/weather-box',
		previewLink: 'https://weather-box.yuliia-tkachenko.dev/',
		techStack: [
			'React',
			'TypeScript',
			'HTML',
			'SCSS',
			'OpenWeather API',
			'Unsplash Image API',
		],
		image: '/assets/videos/weatherbox-poster.jpg',
		video: '/assets/videos/weatherbox.mp4',
	},
	{
		title: 'Software Developer Portfolio Website',
		description:
			'A modern landing page for a Backend Developer portfolio with a clean design, smooth parallax effects, and full responsiveness across all devices.',
		repositoryLink:
			'https://github.com/ecspetra/valerii-tkachenko-back-end-developer',
		previewLink: 'https://www.valeriitkachenko.dev',
		techStack: [
			'React Scroll Parallax',
			'Next.js',
			'React',
			'TypeScript',
			'Tailwind',
		],
		image: '/assets/videos/portfolio-valerii-poster.jpg',
		video: '/assets/videos/portfolio-valerii.mp4',
	},
	{
		title: 'Pet Adoption Hub',
		description:
			'A full-stack pet adoption platform to browse, search, and save pets, submit adoption requests, and manage profiles. Includes Google and email authentication, plus an admin panel for managing pets and requests.',
		repositoryLink: 'https://github.com/ecspetra/pawsadopt',
		previewLink: 'https://pawsadopt.yuliia-tkachenko.dev/',
		techStack: [
			'React',
			'TypeScript',
			'TanStack Query',
			'React Hook Form',
			'Zod',
			'Tailwind',
			'Express.js',
			'PostgreSQL',
			'Prisma ORM',
		],
		image: '/assets/videos/pawsadopt.jpg',
		video: '/assets/videos/pawsadopt.mp4',
	},
	{
		title: 'Film Library',
		description:
			'A film library where users can sign up, explore movies, TV series, and actors, use quick search and filters, leave reviews, ratings, and reactions, add friends, and build their own collections.',
		repositoryLink: 'https://github.com/ecspetra/cinema-street',
		previewLink: 'https://cinema-street.yuliia-tkachenko.dev/',
		techStack: [
			'Next.js',
			'React',
			'TypeScript',
			'Tailwind',
			'Firebase',
			'TMDB API',
		],
		image: '/assets/videos/cinema-street-poster.jpg',
		video: '/assets/videos/cinema-street.mp4',
	},
	{
		title: 'Music Preview Web Player',
		description:
			'A web audio player that connects to a user’s Spotify account and allows playback of track previews through a custom-built player interface.',
		repositoryLink: 'https://github.com/ecspetra/trackslyn',
		previewLink: 'https://trackslyn.yuliia-tkachenko.dev/',
		techStack: ['React', 'TypeScript', 'HTML', 'SCSS', 'Spotify API'],
		image: '/assets/videos/trackslyn-poster.jpg',
		video: '/assets/videos/trackslyn.mp4',
		notes: "To access the project preview, users must be included in the project's allowlist on Spotify for Developers.",
	},
]

export const UI_UX_DESIGNER_PROJECTS_LIST: DesignProject[] = [
	{
		title: 'Muscle car showcase landing page',
		fullSizeSrc: designPortfolioImage1.src,
		thumbnailSrc: '/assets/images/design-portfolio-image-1-small.jpg',
	},
	{
		title: 'Corporate construction company website',
		fullSizeSrc: designPortfolioImage2.src,
		thumbnailSrc: '/assets/images/design-portfolio-image-2-small.jpg',
	},
	{
		title: 'SaaS product landing page with pricing',
		fullSizeSrc: designPortfolioImage3.src,
		thumbnailSrc: '/assets/images/design-portfolio-image-3-small.jpg',
	},
]
