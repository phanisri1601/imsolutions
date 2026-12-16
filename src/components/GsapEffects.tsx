'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* These use the individual translate/scale properties, which stack on top of
   any transform set by framer-motion or hover styles. */
const GFX_CSS = `
.gfx-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10000;
  height: 3px;
  background: linear-gradient(90deg, #ba3232, #e0645f);
  transform: scaleX(0);
  transform-origin: left center;
  pointer-events: none;
}

[data-gfx-heading] {
  translate: 0 var(--gfx-y, 0);
}

[data-gfx-accent] {
  background-image: linear-gradient(currentColor, currentColor);
  background-repeat: no-repeat;
  background-position: 0 94%;
  background-size: var(--gfx-u, 100%) 0.06em;
  padding-bottom: 0.04em;
}

[data-gfx-parallax] {
  scale: 1.1;
  translate: 0 var(--gfx-py, 0);
  will-change: translate;
}

[data-gfx-magnetic] {
  translate: calc(var(--gfx-mx, 0) * 1px) calc(var(--gfx-my, 0) * 1px);
}

@media (prefers-reduced-motion: reduce) {
  .gfx-progress { display: none; }
}
`;

/**
 * Site-wide GSAP scroll effects, re-applied on every page.
 *
 * Everything here moves elements through CSS custom properties that feed the
 * individual `translate` / `scale` CSS properties (see globals.css). Those
 * stack on top of `transform`, so these effects never fight the
 * framer-motion reveals or CSS hover effects already on each section.
 *
 *  1. Scroll progress bar under the header
 *  2. Section headings wipe up into view
 *  3. Red italic heading accents draw an underline
 *  4. Photos drift (parallax) inside their frames
 *  5. Dark feature panels open out as they scroll in   [data-gsap="expand"]
 *  6. Numbers count up                                  [data-gsap-count]
 *  7. Call-to-action buttons follow the cursor (desktop)
 *
 * All of it is skipped for people who prefer reduced motion.
 */
export default function GsapEffects() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx: gsap.Context | undefined;
    const cleanups: (() => void)[] = [];

    // Wait a beat so the new page's sections are mounted and laid out.
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        const main = document.querySelector('main') ?? document.body;
        const vh = window.innerHeight;

        /* 1. Progress bar */
        if (barRef.current) {
          gsap.fromTo(
            barRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
            }
          );
        }

        /* 2. Heading wipe: only headings that start below the fold, so nothing flickers on load */
        main.querySelectorAll<HTMLElement>('section h2').forEach((h) => {
          if (h.closest('[data-gsap-skip]') || h.getBoundingClientRect().top < vh * 0.9) return;
          gsap.fromTo(
            h,
            { clipPath: 'inset(-20% -6% 100% -6%)', '--gfx-y': '0.6em' },
            {
              clipPath: 'inset(-20% -6% -25% -6%)',
              '--gfx-y': '0em',
              duration: 1.1,
              ease: 'expo.out',
              clearProps: 'clipPath',
              scrollTrigger: { trigger: h, start: 'top 88%', once: true },
            }
          );
          h.setAttribute('data-gfx-heading', '');
        });

        /* 3. Accent underline */
        main.querySelectorAll<HTMLElement>('h2 em, h2 [class*="ccent"]').forEach((em) => {
          const cs = getComputedStyle(em);
          // leave gradient-text and already-decorated accents alone
          if (cs.backgroundClip === 'text' || cs.backgroundImage !== 'none') return;
          em.setAttribute('data-gfx-accent', '');
          gsap.fromTo(
            em,
            { '--gfx-u': '0%' },
            {
              '--gfx-u': '100%',
              duration: 1.2,
              delay: 0.35,
              ease: 'power3.inOut',
              scrollTrigger: { trigger: em, start: 'top 85%', once: true },
            }
          );
        });

        /* 4. Photo parallax: large cover images inside a clipping frame */
        main.querySelectorAll<HTMLImageElement>('section img').forEach((img) => {
          const cs = getComputedStyle(img);
          const box = img.getBoundingClientRect();
          if (cs.objectFit !== 'cover' || cs.position !== 'absolute' || box.height < 180) return;
          if (img.closest('[data-gsap-skip], header, [class*="marquee"], [class*="logo"], [class*="Logo"]')) return;
          img.setAttribute('data-gfx-parallax', '');
          gsap.fromTo(
            img,
            { '--gfx-py': '-4%' },
            {
              '--gfx-py': '4%',
              ease: 'none',
              scrollTrigger: { trigger: img.parentElement ?? img, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          );
        });

        /* 5. Expanding dark panels */
        main.querySelectorAll<HTMLElement>('[data-gsap="expand"]').forEach((panel) => {
          gsap.fromTo(
            panel,
            { clipPath: 'inset(6% 5% 6% 5% round 32px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              ease: 'none',
              scrollTrigger: { trigger: panel, start: 'top 95%', end: 'top 35%', scrub: 0.6 },
            }
          );
        });

        /* 6. Count-up numbers: "10+ years" → counts to 10, keeps the rest of the text */
        main.querySelectorAll<HTMLElement>('[data-gsap-count]').forEach((el) => {
          const node = el.firstChild;
          const original = el.textContent ?? '';
          const match = original.match(/^(\d+)([\s\S]*)$/);
          if (!node || node.nodeType !== Node.TEXT_NODE || !match) return;
          const target = parseInt(match[1], 10);
          const rest = match[2];
          const counter = { v: 0 };
          node.nodeValue = `0${rest}`;
          gsap.to(counter, {
            v: target,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => {
              node.nodeValue = `${Math.round(counter.v)}${rest}`;
            },
            onComplete: () => {
              node.nodeValue = original;
            },
          });
          cleanups.push(() => {
            node.nodeValue = original;
          });
        });

        /* 7. Magnetic buttons, mouse only */
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          main
            .querySelectorAll<HTMLElement>('a[class*="Cta"], a[class*="cta"], a[class*="Btn"], a[class*="btn"], button[class*="Btn"]')
            .forEach((btn) => {
              btn.setAttribute('data-gfx-magnetic', '');
              const toX = gsap.quickTo(btn, '--gfx-mx', { duration: 0.5, ease: 'power3.out' });
              const toY = gsap.quickTo(btn, '--gfx-my', { duration: 0.5, ease: 'power3.out' });
              const move = (e: PointerEvent) => {
                const r = btn.getBoundingClientRect();
                toX((e.clientX - (r.left + r.width / 2)) * 0.25);
                toY((e.clientY - (r.top + r.height / 2)) * 0.35);
              };
              const leave = () => {
                toX(0);
                toY(0);
              };
              btn.addEventListener('pointermove', move);
              btn.addEventListener('pointerleave', leave);
              cleanups.push(() => {
                btn.removeEventListener('pointermove', move);
                btn.removeEventListener('pointerleave', leave);
              });
            });
        }
      });

      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(timer);
      cleanups.forEach((fn) => fn());
      ctx?.revert();
      document
        .querySelectorAll('[data-gfx-heading],[data-gfx-accent],[data-gfx-parallax],[data-gfx-magnetic]')
        .forEach((el) => {
          el.removeAttribute('data-gfx-heading');
          el.removeAttribute('data-gfx-accent');
          el.removeAttribute('data-gfx-parallax');
          el.removeAttribute('data-gfx-magnetic');
        });
    };
  }, [pathname]);

  return (
    <>
      <style>{GFX_CSS}</style>
      <div ref={barRef} className="gfx-progress" aria-hidden="true" />
    </>
  );
}
