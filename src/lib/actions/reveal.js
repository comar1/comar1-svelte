export function reveal(node, { delay = 0 } = {}) {
	node.style.opacity = '0';
	node.style.transform = 'translateY(18px)';
	node.style.transition = `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms`;

	let observer;

	if (typeof IntersectionObserver !== 'undefined') {
		observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						node.style.opacity = '1';
						node.style.transform = 'translateY(0)';
						observer.unobserve(node);
					}
				});
			},
			{ threshold: 0.15 }
		);
		observer.observe(node);
	} else {
		node.style.opacity = '1';
		node.style.transform = 'translateY(0)';
	}

	return {
		destroy() {
			observer?.disconnect();
		}
	};
}
