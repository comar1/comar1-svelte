<script>
	import { reveal } from '$lib/actions/reveal.js';

	const jobs = [
		{
			role: 'Mid-level QA/Automation Engineer',
			company: 'NTV360',
			location: 'HM Tower, IT Park, Cebu',
			period: 'Apr 2025 — Present',
			bullets: [
				'Standardized QA practices across 4+ company projects, applying relevant testing methodologies to improve test consistency, defect detection, and release confidence.',
				'Developed maintainable UI automation using Playwright, building reusable test components to streamline regression testing and reduce reliance on repetitive manual execution.',
				'Established load testing using Apache JMeter to measure API endpoint performance, identify bottlenecks, and provide actionable performance metrics for engineering teams.',
				"Pioneered the company's API testing initiative, introducing Bruno as the first API testing tool to establish a foundation for repeatable validation and faster defect detection.",
				'Leveraged BrowserStack to support test case generation and improve test design and coverage across application workflows.',
				'Led and mentored general and QA interns, onboarding them into established workflows and developing standardized onboarding presentations to accelerate ramp-up time.',
				'Gained hands-on experience in database testing, validating data integrity and investigating data-related issues during hotfix scenarios to support accurate fixes and reliable releases.'
			]
		},
		{
			role: 'Frontend Web Developer',
			company: 'Glophics Web Design and Advertising',
			location: 'IT Tower 2, Cebu',
			period: 'Jun 2024 — Mar 2025',
			bullets: [
				'Built an internal documentation web app that became the in-house reference for shipping products, improving consistency across releases.',
				'Maintained and supported seven live websites across the U.S., Japan, Singapore, New Zealand, and Australia, ensuring consistent performance across regions.',
				'Improved page performance by optimizing images and CSS across all live platforms, reducing load times.',
				'Designed and built a custom CMS platform from scratch with a Google Docs-style collaborative editing experience.',
				'Delivered professional-level work using NuxtJS, Sass, Laravel, and AWS, with working knowledge of Cloudflare Pages and CI/CD deployment pipelines.'
			]
		},
		{
			role: 'Junior Web Developer',
			company: 'Increment Technologies',
			location: 'Talamban, Cebu',
			period: 'May 2021 — Nov 2021',
			bullets: [
				'Developed responsive web pages utilizing Vue.js and successfully migrated to React amid the pandemic, resulting in enhanced performance and user engagement metrics.',
				'Made a responsive landing page with a dynamic header.',
				'Built an account page where users can create, update and delete their account information (full CRUD).'
			]
		},
		{
			role: 'Junior Web Developer',
			company: 'Freelance',
			location: '',
			period: 'Jan 2023 — Feb 2024',
			bullets: [
				'Created fully functional APIs using Laravel and ExpressJS that output JSON for easy consumption by frontend developers, supporting create, paginated read, update and delete.',
				'Built multiple webpages and modals to spec based on client-provided designs using SvelteJS.'
			]
		}
	];
</script>

<section id="experience" use:reveal>
	<h2 class="section-heading"><span class="accent-number">02.</span> Experience</h2>

	<div class="mt-8 space-y-6">
		{#each jobs as job, i}
			<article class="job-card" use:reveal={{ delay: i * 80 }}>
				<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
					<h3 class="text-base md:text-lg font-semibold text-[var(--text-heading)]">{job.role}</h3>
					<span class="text-xs font-mono text-[var(--text-secondary)] whitespace-nowrap">{job.period}</span>
				</div>
				<p class="text-sm mt-1">
					<span class="text-[var(--accent)]">{job.company}</span>
					{#if job.location}<span class="text-[var(--text-secondary)]"> · {job.location}</span>{/if}
				</p>
				<ul class="bullet-list mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
					{#each job.bullets as bullet}
						<li>{bullet}</li>
					{/each}
				</ul>
			</article>
		{/each}
	</div>
</section>
