import { writable } from 'svelte/store';
import { browser } from '$app/environment';

function persisted(key, initial) {
	const value = browser ? (localStorage.getItem(key) ?? initial) : initial;
	const store = writable(value);

	if (browser) {
		store.subscribe((v) => {
			try {
				localStorage.setItem(key, v);
			} catch (e) {
				// storage unavailable (private mode, etc.) — ignore
			}
		});
	}

	return store;
}

export const version = persisted('comar-site-version', 'v2');
export const theme = persisted('comar-site-theme', 'dark');
