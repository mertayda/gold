import { gsap } from 'gsap';

type RevealOptions = {
	y?: number;
	delay?: number;
	duration?: number;
};

export const reveal = (node: HTMLElement, options: RevealOptions = {}) => {
	const { y = 30, delay = 0, duration = 0.8 } = options;

	gsap.set(node, { opacity: 0, y });

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					gsap.to(node, {
						opacity: 1,
						y: 0,
						duration,
						delay,
						ease: 'power3.out'
					});
					observer.unobserve(node);
				}
			});
		},
		{ threshold: 0.2 }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
};
