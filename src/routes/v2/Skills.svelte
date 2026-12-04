<script>
	import { reveal } from '$lib/actions/reveal.js';

	const categories = [
		{
			title: 'Testing & QA',
			items: [
				{ name: 'Playwright', href: 'https://playwright.dev' },
				{ name: 'Apache JMeter', href: 'https://jmeter.apache.org' },
				{ name: 'Bruno', href: 'https://www.usebruno.com' },
				{ name: 'BrowserStack', href: 'https://www.browserstack.com' },
				{ name: 'Jira', href: 'https://www.atlassian.com/software/jira' },
				{ name: 'TypeScript', href: 'https://www.typescriptlang.org' },
				{ name: 'API Testing' },
				{ name: 'Performance Testing' },
				{ name: 'Regression Testing' }
			]
		},
		{
			title: 'Frontend',
			items: [
				{ name: 'Svelte', href: 'https://svelte.dev' },
				{ name: 'React.js', href: 'https://react.dev' },
				{ name: 'Vue.js / Nuxt', href: 'https://vuejs.org' },
				{ name: 'HTML & CSS', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
				{ name: 'TailwindCSS', href: 'https://tailwindcss.com' }
			]
		},
		{
			title: 'Backend',
			items: [
				{ name: 'PHP (Laravel, CodeIgniter)', href: 'https://laravel.com' },
				{ name: 'Express.js', href: 'https://expressjs.com' },
				{ name: 'Golang', href: 'https://go.dev' },
				{ name: 'JSON / AJAX' }
			]
		},
		{
			title: 'Database',
			items: [
				{ name: 'MySQL', href: 'https://www.mysql.com' },
				{ name: 'PostgreSQL', href: 'https://www.postgresql.org' },
				{ name: 'Firebase', href: 'https://firebase.google.com' },
				{ name: 'SQLite', href: 'https://www.sqlite.org' }
			]
		},
		{
			title: 'Other Tools',
			items: [
				{ name: 'Github', href: 'https://github.com' },
				{ name: 'Adobe Premiere Pro', href: 'https://www.adobe.com/products/premiere.html' }
			]
		}
	];
</script>

<section id="skills" use:reveal>
	<h2 class="section-heading"><span class="accent-number">03.</span> Skills</h2>

	<div class="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
		{#each categories as cat, i}
			<div use:reveal={{ delay: i * 60 }}>
				<h3 class="text-xs font-semibold uppercase tracking-widest mb-3 text-[var(--accent)]">
					{cat.title}
				</h3>
				<div class="flex flex-wrap gap-2">
					{#each cat.items as item}
						{#if item.href}
							<a
								href={item.href}
								target="_blank"
								rel="noopener noreferrer"
								class="chip chip-link"
							>
								{item.name}
							</a>
						{:else}
							<span class="chip">{item.name}</span>
						{/if}
					{/each}
				</div>
			</div>
		{/each}
	</div>
</section>

<style>
	.chip-link {
		cursor: pointer;
		transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
	}
	.chip-link:hover {
		border-color: var(--accent);
		color: var(--accent);
		background: color-mix(in srgb, var(--accent) 12%, transparent);
	}
</style>
