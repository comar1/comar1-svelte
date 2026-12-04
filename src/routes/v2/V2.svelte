<script>
	import { onMount } from 'svelte';
	import Sidebar from './Sidebar.svelte';
	import About from './About.svelte';
	import Experience from './Experience.svelte';
	import Skills from './Skills.svelte';
	import Projects from './Projects.svelte';
	import Contact from './Contact.svelte';

	let orbEl;

	onMount(() => {
		let targetX = window.innerWidth / 2;
		let targetY = window.innerHeight / 2;
		let x = targetX;
		let y = targetY;
		let raf;

		function handleMove(e) {
			targetX = e.clientX;
			targetY = e.clientY;
		}

		function animate() {
			x += (targetX - x) * 0.12;
			y += (targetY - y) * 0.12;
			if (orbEl) {
				orbEl.style.transform = `translate(${x - 225}px, ${y - 225}px)`;
			}
			raf = requestAnimationFrame(animate);
		}

		window.addEventListener('mousemove', handleMove);
		raf = requestAnimationFrame(animate);

		return () => {
			window.removeEventListener('mousemove', handleMove);
			cancelAnimationFrame(raf);
		};
	});
</script>

<div
	class="relative min-h-screen font-sans bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300"
>
	<div bind:this={orbEl} class="cursor-orb" aria-hidden="true"></div>
	<Sidebar />
	<main
		class="relative z-10 w-full md:ml-[40%] lg:ml-[35%] md:w-[60%] lg:w-[65%] px-6 md:px-10 lg:px-16 py-16 md:py-24 space-y-24 md:space-y-32"
	>
		<About />
		<Experience />
		<Skills />
		<Projects />
		<Contact />
	</main>
</div>

<style>
	.cursor-orb {
		position: fixed;
		top: 0;
		left: 0;
		width: 450px;
		height: 450px;
		border-radius: 50%;
		background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
		opacity: 0.14;
		filter: blur(50px);
		pointer-events: none;
		z-index: 0;
		will-change: transform;
	}
</style>
