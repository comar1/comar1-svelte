<script>
	import { onMount } from 'svelte';
	import { theme } from '$lib/stores/ui.js';

	onMount(() => {
		return theme.subscribe((value) => {
			document.documentElement.setAttribute('data-theme', value);
		});
	});
</script>

<nav class="hidden">
<a href="/">home</a>
<a href="/blog">blog</a>
</nav>

<slot />