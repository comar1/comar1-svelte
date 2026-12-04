<script>
	import { reveal } from '$lib/actions/reveal.js';
	import avatar from '$lib/img/comar.jpg';

	const quickFacts = ['Cebu City, PH', 'English (C2)', 'Cebuano', 'Some French'];
</script>

<section id="about" use:reveal>
	<h2 class="section-heading"><span class="accent-number">01.</span> About Me</h2>

	<div class="mt-6 flex flex-col-reverse md:flex-row gap-8 items-start">
		<div class="space-y-4 text-sm md:text-[15px] leading-relaxed text-[var(--text-secondary)]">
			<p>
				I'm a <strong class="text-[var(--accent)] font-semibold">QA Engineer</strong> who career-swapped
				from a <strong class="text-[var(--accent)] font-semibold">Frontend Engineer</strong>, now working
				as a QA/Automation Engineer at <span class="text-[var(--text-heading)]">NTV360</span> in Cebu,
				where I standardize testing practices across multiple product teams and build the tooling that
				keeps releases confident.
			</p>
			<p>
				That frontend background still shapes how I test: I automate UI regression with
				<strong class="text-[var(--accent)] font-semibold">Playwright</strong>, load-test APIs with
				<strong class="text-[var(--accent)] font-semibold">Apache JMeter</strong>, and lead
				<strong class="text-[var(--accent)] font-semibold">API testing</strong> initiatives using
				<strong class="text-[var(--accent)] font-semibold">Bruno</strong> and
				<strong class="text-[var(--accent)] font-semibold">BrowserStack</strong> — while still building
				clean, accessible front-ends with Svelte, Vue and React on the side.
			</p>
			<p>
				Outside of work, I lead and mentor QA interns, edit video for fun (I once led a 4-person
				editing team for 5 months), and I'm finishing my BS in Information Technology at the
				University of San Carlos.
			</p>
			<ul class="flex flex-wrap gap-2 pt-2">
				{#each quickFacts as fact}
					<li class="chip">{fact}</li>
				{/each}
			</ul>
		</div>

		<img
			src={avatar}
			alt="Francis Comar"
			class="w-28 h-28 md:w-36 md:h-36 rounded-xl object-cover shrink-0 border-2 border-[var(--border)]"
			style="box-shadow: var(--shadow);"
		/>
	</div>
</section>
