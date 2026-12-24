import { useLayoutEffect, type RefObject } from 'react';

const ROW_GAP_MS = 80;
/** How long after a box starts to rise its drawing starts to move. */
const INNER_AFTER_MS = 500;

/**
 * Scroll entrances for every `[data-anim]` under `root`, with one observer.
 * `data-anim="reveal"` rises into place, `"enter"` runs the drawing's own animation (CSS does both).
 * Only what starts below the screen (or shows a sliver of itself) is ever hidden; without this hook the page is simply complete.
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
    useLayoutEffect(() => {
        const node = root.current;
        if (!node || !('IntersectionObserver' in window)) return;
        if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

        const complete = (el: HTMLElement) => {
            delete el.dataset.reveal;
            delete el.dataset.enter;
            observer.unobserve(el);
        };
        const observer = new IntersectionObserver(entries => {
            let started = 0; // what starts together goes one after the other
            const ordered = [...entries].sort((a, b) =>
                a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
            for (const { target, boundingClientRect: rect } of ordered) {
                const el = target as HTMLElement;
                if (rect.bottom <= 0) {
                    complete(el); // jumped past (End, anchor, restored scroll): nothing to play
                    continue;
                }
                const visible = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
                const shows = (share: number) => visible >= Math.min(rect.height, innerHeight) * share;
                if (el.dataset.reveal === 'wait' && shows(0.14)) {
                    const delay = started++ * ROW_GAP_MS;
                    el.style.setProperty('--sc-delay', `${delay}ms`);
                    el.dataset.reveal = 'play';
                    el.dataset.until = String(performance.now() + delay + INNER_AFTER_MS);
                }
                const box = el.closest<HTMLElement>('[data-anim~="reveal"]');
                if (el.dataset.enter === 'wait' && box?.dataset.reveal !== 'wait' && shows(0.45)) {
                    el.style.setProperty('--sc-after', `${Math.max(0, Number(box?.dataset.until ?? 0) - performance.now())}ms`);
                    el.dataset.enter = 'play';
                }
                if (el.dataset.reveal !== 'wait' && el.dataset.enter !== 'wait') observer.unobserve(el);
            }
        }, {
            // the huge top margin makes "scrolled past" count as intersecting, so a jump cannot skip anything
            rootMargin: '100000px 0px 0px 0px',
            threshold: Array.from({ length: 21 }, (_, i) => i / 20),
        });

        const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
        // A prerendered page may be out from under its splash, and scrolled, before this runs: then nothing
        // in view gets hidden.
        const splash = document.getElementById('sc-splash');
        const painted = !!window.scFirst && (!splash || splash.classList.contains('out'));
        const anchor = target ? target.getBoundingClientRect().top + scrollY : 0;
        const from = (painted ? Math.max(anchor, scrollY) : anchor) + innerHeight;
        const marked = [...node.querySelectorAll<HTMLElement>('[data-anim]')]
            .filter(el => {
                const { top, height } = el.getBoundingClientRect();
                // a drawing of which only a sliver shows waits too: its animation would be over unseen
                return top + scrollY + (el.dataset.anim === 'enter' && !painted ? height * 0.1 : 0) >= from;
            });
        for (const el of marked) {
            const kinds = el.dataset.anim!.split(' ');
            if (kinds.includes('reveal')) el.dataset.reveal = 'wait';
            if (kinds.includes('enter')) el.dataset.enter = 'wait';
            observer.observe(el);
            // load animations of a painted page have been running unseen: back to their first frame
            if (painted) el.getAnimations({ subtree: true }).forEach(animation => {
                if (animation.timeline === document.timeline) animation.currentTime = 0;
            });
        }

        // keyboard reaches it first: show it at once
        const onFocus = (e: FocusEvent) => {
            const el = (e.target as HTMLElement).closest<HTMLElement>('[data-anim]');
            if (el) complete(el);
        };
        node.addEventListener('focusin', onFocus);
        return () => {
            observer.disconnect();
            node.removeEventListener('focusin', onFocus);
            marked.forEach(complete);
        };
    }, [root]);
}
