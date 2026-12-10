// Content is grounded in Peter's CV (2026-09-23). Client work is described by
// domain only: no client names, product names, or identifying details.

export const site = {
	name: 'Peter Sormunen',
	title: 'Senior Full-Stack Developer',
	description:
		'Full-stack developer in Espoo, Finland. React and TypeScript, with Node.js or Java and Spring Boot on the backend. Ten years of production web work, from greenfield systems to modernising legacy codebases.',
	email: 'peter.sormunen@outlook.com',
	location: 'Espoo, Finland',
	timezone: 'Finnish time (EET/EEST)',
	availability: 'On a long-term client engagement, but always happy to hear from you',
	linkedin: 'https://www.linkedin.com/in/petersormunen',
	github: 'https://github.com/sormpe',
	statement: 'Frontend, backend and cloud, on new\u00a0systems and the ones you already run.',
};

export const experience = [
	{
		company: 'Crowd Collective',
		title: 'Senior Consultant',
		period: '2021–present',
		projects: ['erp', 'matching', 'university', 'high-traffic', 'pricing'],
		summary:
			'Consultant across client engagements in enterprise ERP, higher education, high-traffic consumer web, and B2B pricing, alongside internal tooling. My work has ranged from hands-on development to helping teams plan and deliver their work.',
	},
	{
		company: 'Aalto University',
		title: 'Software Developer, Research Assistant, Teaching Assistant',
		period: '2020–2021',
		projects: ['education'],
		summary:
			'At Aalto, I combined software development, research, and teaching assistant work. I supported an introductory web programming course and developed a learning platform for my M.Sc. thesis.',
	},
	{
		company: 'Envault Corporation',
		title: 'Software Developer',
		period: '2016–2019',
		projects: [],
		summary:
			'Built frontend and React Native features across security products, refactoring existing code, supporting an Android app in production, maintaining WordPress sites, building CI/CD pipelines, and carrying out black-box testing.',
	},
];

export const education = [
	{
		school: 'University of Helsinki',
		degree: 'Bachelor’s Programme in Mathematical Sciences',
		period: '2026–present',
	},
	{
		school: 'Aalto University',
		degree: 'Master of Science, Computer Science',
		period: '2018–2020',
	},
	{
		school: 'Aalto University',
		degree: 'Bachelor of Science, Computer Science',
		period: '2015–2018',
	},
	{
		school: 'Saimaa Vocational College Sampo',
		degree: 'Vocational Qualification in ICT',
		period: '2012–2015',
	},
];

export const layers = [
	{
		id: 'frontend',
		name: 'Frontend',
		intro: 'Interfaces people use every day, and the codebases behind them.',
		order: ['erp', 'pricing', 'university', 'high-traffic', 'portfolio', 'education'],
	},
	{
		id: 'backend',
		name: 'Backend',
		intro: 'Services, integrations, and the business rules they carry.',
		order: ['erp', 'pricing', 'university', 'matching', 'education'],
	},
	{
		id: 'cloud',
		name: 'Cloud',
		intro: 'Hosting, infrastructure, and the code that deploys it.',
		order: ['high-traffic', 'matching', 'pricing'],
	},
] as const;

export type LayerId = (typeof layers)[number]['id'];

// Newest first: this order is the By date view. Each layer sets its own order above.
export const projects: {
	id: string;
	name: string;
	category: string;
	years: string;
	role: string;
	summary: string;
	stack: string[];
	work: Partial<Record<LayerId, string[]>>;
}[] = [
	{
		id: 'erp',
		name: 'ERP Modernisation',
		category: 'Client work',
		years: '2026–present',
		role: 'AI agent engineer',
		summary: 'Modernising a business-critical ERP from a legacy Java interface to React, with AI agents doing the conversion.',
		stack: ['React', 'TypeScript', 'Java', 'Claude Code'],
		work: {
			frontend: [
				'Build the system’s search views, editors, and dialogs in React, steering AI agents that convert the legacy interface.',
				'Review and refine agent-generated code so it meets the project’s architecture and UI standards.',
			],
			backend: [
				'Design the REST APIs behind the new views, on a Java backend.',
				'Build the tooling and checks that keep agent-driven development safe at this scale.',
			],
		},
	},
	{
		id: 'matching',
		name: 'Consultant Matching Tool',
		category: 'Internal · Crowd Collective',
		years: '2026',
		role: 'Full-stack AI developer',
		summary: 'An LLM-based tool that matches consultants to new job listings.',
		stack: ['Python', 'AWS', 'LLM'],
		work: {
			backend: [
				'Built a Python service that collects job listings from several sources and uses an LLM to rank the best-fitting consultants.',
				'Built spec-first: written specifications and implementation plans guide AI-agent-based development.',
				'Added custom agents to the workflow, including a code reviewer agent that checks generated code against the project’s conventions before it’s accepted.',
			],
			cloud: ['Runs on AWS and delivers its results automatically to the team’s chat.'],
		},
	},
	{
		id: 'portfolio',
		name: 'This Portfolio',
		category: 'Personal project',
		years: '2026–present',
		role: 'Designer and developer',
		summary: 'The site you’re on, designed and built with AI agents.',
		stack: ['Astro', 'TypeScript', 'Claude Code'],
		work: {
			frontend: [
				'Built with Claude Code, using a design skill to steer the agent away from generic AI-generated UI.',
				'Refined typography, colour, spacing, and responsiveness through rounds of critique, audit, and polish.',
			],
		},
	},
	{
		id: 'university',
		name: 'University Information Services',
		category: 'Client work',
		years: '2024–2026',
		role: 'Full-stack developer',
		summary: 'Full-stack work across several web services for a large university.',
		stack: ['React', 'TypeScript', 'Node.js', 'Elasticsearch', 'PostgreSQL', 'Java'],
		work: {
			frontend: [
				'Added TypeScript to older JavaScript codebases and moved component tests from Enzyme to React Testing Library, without pausing feature work.',
				'Worked on major features, including a new course search.',
				'Improved accessibility with the team’s specialists and supported design system adoption across services.',
				'Brought AI agents into the team’s daily development and started a wider discussion on AI-assisted development at the university.',
			],
			backend: [
				'Built the backend for the new course search: an Express API and an Elasticsearch indexer that gathers data from the student information system.',
				'Built a multi-stage, multi-party submission process end to end, with statuses, comments, grades, user roles, and audit logging.',
				'Integrated library, event, and lunch menu services, and made smaller fixes to Java and Spring Boot integration services.',
			],
		},
	},
	{
		id: 'high-traffic',
		name: 'High-Traffic Consumer Platform',
		category: 'Client work',
		years: '2024',
		role: 'Frontend developer',
		summary: 'Frontend development for a high-traffic consumer web service.',
		stack: ['React', 'TypeScript', 'AWS'],
		work: {
			frontend: [
				'Delivered new features and fixed production issues on a high-traffic service.',
				'Reviewed code to keep releases consistent, and contributed to early work on a major platform migration.',
			],
			cloud: [
				'Designed and built a rate-limiting proxy on AWS Lambda, deployed with CDK, to cut automated traffic.',
				'Helped the cloud team adopt TypeScript for new CDK projects.',
				'Designed the proxy’s Redshift database with the cloud team and built its CI/CD pipeline.',
			],
		},
	},
	{
		id: 'pricing',
		name: 'Pricing & Offer System',
		category: 'Client work',
		years: '2021–2023',
		role: 'Full-stack developer',
		summary: 'A greenfield internal pricing system that grew from price lists into offer generation.',
		stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
		work: {
			frontend: ['Built the React and TypeScript interface for creating customer price lists and, later, offers.'],
			backend: [
				'Joined on day one as the first developer and built the backend and PostgreSQL database from scratch.',
				'Designed a normalised data model for price rounding, the organisation structure, bulk price changes, and imports of legacy data, then extended it to offers without large migrations.',
				'Built and maintained integrations with the company’s ERP, the source for pricing and customer data.',
				'Worked through requirements with business stakeholders and turned their pricing rules into features.',
			],
			cloud: [
				'Ran the databases on AWS RDS with CloudWatch logging and backups, and stored generated PDFs in S3.',
				'Built the CI/CD pipeline, with Docker and Heroku.',
			],
		},
	},
	{
		id: 'education',
		name: 'Programming Education Platform',
		category: 'Research · Aalto University',
		years: '2020–2021',
		role: 'Developer and M.Sc. thesis author',
		summary: 'A learning platform for an introductory web programming course at Aalto.',
		stack: ['Gatsby', 'React', 'TypeScript', 'Node.js'],
		work: {
			frontend: [
				'Built the Gatsby and React platform around what course instructors needed, including tools for reusable code annotations.',
				'In use from the spring 2021 course, with positive feedback from users.',
			],
			backend: ['Connected several grading services and added LTI so the platform works across learning environments.'],
		},
	},
];

export const skills = [
	{ group: 'Languages', items: ['TypeScript', 'JavaScript', 'Java', 'Python', 'PHP'] },
	{ group: 'Frontend', items: ['React', 'Next.js', 'Gatsby', 'React Native'] },
	{ group: 'Backend & data', items: ['Node.js', 'Express', 'Spring Boot', 'Ruby on Rails', 'REST APIs', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Elasticsearch'] },
	{ group: 'Testing', items: ['Playwright', 'Cypress', 'Vitest', 'React Testing Library'] },
	{ group: 'Cloud & DevOps', items: ['AWS', 'AWS CDK', 'Docker', 'CI/CD', 'OpenShift', 'Ansible', 'Sentry'] },
	{ group: 'AI-assisted development', items: ['Claude Code', 'GitHub Copilot', 'Custom agents', 'Spec-driven development', 'Agentic workflows', 'LLM integration'] },
	{ group: 'Ways of working', items: ['Scrum facilitation', 'Requirements analysis', 'Code review', 'Accessibility', 'Design systems'] },
];

export const spokenLanguages = ['Finnish (native)', 'English (professional)', 'Swedish (basic)'];
