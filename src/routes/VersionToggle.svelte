<script>
	import { version, theme } from '$lib/stores/ui.js';

	function setVersion(v) {
		$version = v;
	}
	function toggleTheme() {
		$theme = $theme === 'dark' ? 'light' : 'dark';
	}
</script>

<div class="fixed top-3 right-3 md:top-5 md:right-5 z-50 flex items-center gap-2">
	<button
		type="button"
		class="theme-toggle"
		on:click={toggleTheme}
		aria-label="Toggle light and dark mode"
		title="Toggle light / dark mode"
	>
		{#if $theme === 'dark'}
			<svg viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
				<circle cx="12" cy="12" r="4" />
				<path
					d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
				/>
			</svg>
		{:else}
			<svg viewBox="0 0 24 24" class="icon" fill="currentColor">
				<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
			</svg>
		{/if}
	</button>

	<div class="version-switch" role="group" aria-label="Site version">
		<button type="button" class:active={$version === 'v1'} on:click={() => setVersion('v1')}>v1</button>
		<button type="button" class:active={$version === 'v2'} on:click={() => setVersion('v2')}>v2</button>
		<span class="thumb" class:right={$version === 'v2'}></span>
	</div>
</div>

<style>
	.theme-toggle {
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 999px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(10, 25, 47, 0.65);
		border: 1px solid rgba(255, 255, 255, 0.15);
		color: #fff;
		backdrop-filter: blur(8px);
		cursor: pointer;
		transition: border-color 0.2s ease;
		flex-shrink: 0;
	}
	.theme-toggle:hover {
		border-color: rgba(255, 255, 255, 0.4);
	}
	.icon {
		width: 1.1rem;
		height: 1.1rem;
	}

	.version-switch {
		position: relative;
		display: flex;
		width: 5.5rem;
		height: 2.25rem;
		border-radius: 999px;
		background: rgba(10, 25, 47, 0.65);
		border: 1px solid rgba(255, 255, 255, 0.15);
		backdrop-filter: blur(8px);
		overflow: hidden;
	}
	.version-switch button {
		position: relative;
		z-index: 1;
		flex: 1;
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.03em;
		color: rgba(255, 255, 255, 0.65);
		transition: color 0.25s ease;
		cursor: pointer;
	}
	.version-switch button.active {
		color: #0a192f;
	}
	.thumb {
		position: absolute;
		top: 2px;
		left: 2px;
		width: calc(50% - 2px);
		height: calc(100% - 4px);
		border-radius: 999px;
		background: #64ffda;
		transition: transform 0.3s cubic-bezier(0.65, 0, 0.35, 1);
	}
	.thumb.right {
		transform: translateX(100%);
	}
</style>
