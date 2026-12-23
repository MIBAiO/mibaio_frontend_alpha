import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function easeInOut(progress) {
	return progress * progress * (3 - 2 * progress);
}

const ScrollToTop = ({ children }) => {
	const { pathname, hash, key } = useLocation();

	useEffect(() => {
		if (!hash) {
			window.scrollTo(0, 0);
			return;
		}
		const input = new AbortController();
		let frame;
		const cancelScroll = () => {
			cancelAnimationFrame(frame);
			input.abort();
		};

		frame = requestAnimationFrame(() => {
			const anchor = document.getElementById(hash.slice(1));
			const target = anchor?.getClientRects().length ? anchor : document.getElementById("room-demo");
			if (!target) return;

			const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
				|| document.querySelector('.showcase-demo[data-reduced-motion="true"]');
			const from = window.scrollY;
			const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
			const readDestination = () => {
				const limit = document.documentElement.scrollHeight - window.innerHeight;
				return Math.max(0, Math.min(window.scrollY + target.getBoundingClientRect().top - margin, limit));
			};
			const to = readDestination();
			if (reduced || Math.abs(to - from) < 2) {
				window.scrollTo(0, to);
				return;
			}

			const start = performance.now();
			const duration = Math.min(780, Math.max(420, Math.abs(to - from) * .55));
			const tick = (now) => {
				const progress = Math.min((now - start) / duration, 1);
				window.scrollTo(0, from + (readDestination() - from) * easeInOut(progress));
				if (progress < 1) frame = requestAnimationFrame(tick);
				else input.abort();
			};
			for (const event of ["wheel", "touchstart", "keydown"]) {
				window.addEventListener(event, cancelScroll, { passive: true, signal: input.signal });
			}
			frame = requestAnimationFrame(tick);
		});
		return cancelScroll;
	}, [pathname, hash, key]);

	return children || null;
};

export default ScrollToTop;
