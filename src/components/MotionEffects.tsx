'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Site-wide motion layer. Adds behaviour through classes / CSS custom properties only,
 * so it never changes React-rendered markup:
 *  - scroll reveals for headings, labels, lead text and anything with [data-reveal]
 *  - scroll parallax for [data-parallax="<speed>"] (uses the CSS `translate` property)
 *  - pointer spotlight for [data-spotlight]; [data-pointer] only tracks (sets --mx / --my)
 *  - magnetic pull for [data-magnetic]
 *  - a cursor ring and a scroll progress bar on desktop
 * Everything is skipped when the visitor prefers reduced motion.
 */
const REVEAL_SELECTOR = '.ims-heading, .ims-eyebrow, .ims-lead, [data-reveal]';

export default function MotionEffects() {
    const pathname = usePathname();

    useEffect(() => {
        const root = document.documentElement;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            root.classList.remove('motion-ready');
            return;
        }

        // ── Reveals ──
        // Checked by position on scroll (not IntersectionObserver): fully clip-path'd
        // elements never report as intersecting in Chromium.
        let pending = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
        const revealCheck = () => {
            if (!pending.length) return;
            const line = window.innerHeight * 0.9;
            pending = pending.filter((el) => {
                const r = el.getBoundingClientRect();
                if (r.top < line && r.bottom > 0 && (r.width > 0 || r.height > 0)) {
                    el.classList.add('in-view');
                    return false;
                }
                // also release anything the visitor has already scrolled past
                if (r.bottom <= 0) {
                    el.classList.add('in-view');
                    return false;
                }
                return true;
            });
        };
        revealCheck();
        root.classList.add('motion-ready');

        // ── Parallax + progress bar (one rAF loop driven by scroll) ──
        const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
        const bar = document.getElementById('ims-scroll-progress');
        let ticking = false;
        const update = () => {
            ticking = false;
            revealCheck();
            const vh = window.innerHeight;
            for (const el of parallaxEls) {
                const host = el.parentElement ?? el;
                const r = host.getBoundingClientRect();
                if (r.bottom < -100 || r.top > vh + 100) continue;
                const speed = parseFloat(el.dataset.parallax || '0.1');
                const offset = (r.top + r.height / 2 - vh / 2) * -speed;
                el.style.translate = `0 ${offset.toFixed(1)}px`;
            }
            if (bar) {
                const max = document.documentElement.scrollHeight - vh;
                bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
            }
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        // ── Pointer effects (desktop only) ──
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const cursor = document.getElementById('ims-cursor');
        let magnetEl: HTMLElement | null = null;

        const onPointerMove = (e: PointerEvent) => {
            const target = e.target as Element | null;

            const spot = target?.closest<HTMLElement>('[data-spotlight], [data-pointer]');
            if (spot) {
                const r = spot.getBoundingClientRect();
                spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
                spot.style.setProperty('--my', `${e.clientY - r.top}px`);
            }

            const magnet = target?.closest<HTMLElement>('[data-magnetic]') ?? null;
            if (magnetEl && magnetEl !== magnet) magnetEl.style.translate = '';
            magnetEl = magnet;
            if (magnet) {
                const r = magnet.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
                const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
                magnet.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
            }

            if (cursor) {
                cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
                const interactive = target?.closest('a, button, [role="button"], input, textarea, select');
                cursor.classList.toggle('is-active', Boolean(interactive));
                cursor.classList.add('is-visible');
            }
        };
        const onLeave = () => cursor?.classList.remove('is-visible');

        if (finePointer) {
            document.addEventListener('pointermove', onPointerMove, { passive: true });
            document.addEventListener('pointerleave', onLeave);
        }

        // late content (lazy images, client components) can shift positions
        const late = window.setTimeout(onScroll, 600);

        return () => {
            window.clearTimeout(late);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            document.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerleave', onLeave);
            if (magnetEl) magnetEl.style.translate = '';
        };
    }, [pathname]);

    return (
        <>
            <div id="ims-scroll-progress" className="ims-scroll-progress" aria-hidden="true" />
            <div id="ims-cursor" className="ims-cursor" aria-hidden="true" />
        </>
    );
}
