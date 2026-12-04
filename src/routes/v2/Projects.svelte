<script>
	import { reveal } from '$lib/actions/reveal.js';
	import newletter from '$lib/projects/newletter.png';
	import accountmodal from '$lib/projects/accountmodal.png';
	import recipe from '$lib/projects/recipe.png';

	const projects = [
		{
			title: 'Recipe Modal',
			desc: 'A simple recipe page made in pure HTML and CSS.',
			img: recipe,
			href: 'https://candid-buttercream-102d05.netlify.app/'
		},
		{
			title: 'Newsletter Modal',
			desc: 'Built with SvelteKit and TailwindCSS, with live email validation before submit.',
			img: newletter,
			href: 'https://65ec3ac307d3d40008194353--newsletter-modal.netlify.app/'
		},
		{
			title: 'User Account Modal',
			desc: 'A popup account modal for user management — my first deployed modal.',
			img: accountmodal,
			href: 'https://fastidious-marzipan-71b23e.netlify.app/'
		}
	];
</script>

<section id="projects" use:reveal>
	<h2 class="section-heading"><span class="accent-number">04.</span> Projects</h2>

	<article class="mt-8 featured-project" use:reveal>
		<p class="text-xs uppercase tracking-widest text-[var(--accent)]">Featured Project</p>
		<h3 class="text-lg font-semibold mt-1 text-[var(--text-heading)] flex items-center gap-2">
			Copalgen — Color Palette Generator
			<a
				href="https://copalgen.app"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Open Copalgen"
				title="Open Copalgen"
				class="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
			>
				<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
					<path d="M15 3h6v6" />
					<path d="M10 14 21 3" />
				</svg>
			</a>
		</h3>
		<ul class="bullet-list mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
			<li>
				Shipped 19 <strong class="text-[var(--text-heading)] font-semibold">SEO</strong>-optimized
				pages with structured data and automated sitemaps, then diagnosed a domain bug that was
				hurting SEO and causing a Google <strong class="text-[var(--text-heading)] font-semibold"
					>AdSense</strong
				> rejection — fixing both at once.
			</li>
			<li>
				Integrated and iterated on donation monetization (<strong
					class="text-[var(--text-heading)] font-semibold">Ko-fi</strong
				>, <strong class="text-[var(--text-heading)] font-semibold">Buy Me a Coffee</strong>),
				reverse-engineering third-party widgets for safe SPA integration before settling on a
				custom-branded solution.
			</li>
			<li>
				Built a full client-side color tool — 7 harmony algorithms,
				<strong class="text-[var(--text-heading)] font-semibold">WCAG</strong> contrast checking,
				image color extraction — in a ~108KB gzipped bundle with zero server-side processing.
			</li>
		</ul>
	</article>

	<div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
		{#each projects as p, i}
			<a
				href={p.href}
				target="_blank"
				rel="noopener noreferrer"
				class="project-card"
				use:reveal={{ delay: i * 80 }}
			>
				<img src={p.img} alt={p.title} class="w-full h-36 object-cover rounded-md" />
				<h4 class="mt-3 font-semibold text-sm text-[var(--text-heading)]">{p.title}</h4>
				<p class="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{p.desc}</p>
			</a>
		{/each}
	</div>

	<a
		href="https://comarsporfolio.netlify.app/"
		target="_blank"
		rel="noopener noreferrer"
		class="inline-block mt-8 text-sm font-medium text-[var(--accent)] hover:underline"
	>
		View full portfolio →
	</a>
</section>
