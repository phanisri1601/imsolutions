'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Styles = Record<string, string>;

/**
 * GSAP effects for the service-page detail sections (ServiceDeepDive).
 * Works alongside the framer-motion reveals: it only animates child elements
 * framer does not touch, or properties framer does not use (clip-path,
 * the individual translate/scale properties via CSS variables).
 */
export function useDeepDiveEffects(rootRef: RefObject<HTMLDivElement | null>, styles: Styles) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const $ = <T extends Element = HTMLElement>(cls: string, scope: ParentNode = root) =>
      Array.from(scope.querySelectorAll<T & Element>(`.${styles[cls]}`)) as T[];
    const cleanups: (() => void)[] = [];
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const ctx = gsap.context(() => {
      /* Intro: channel tags pop in, "what you get" rows slide in */
      $('channels').forEach((list) => {
        gsap.from(list.children, {
          autoAlpha: 0,
          y: 18,
          scale: 0.85,
          duration: 0.6,
          ease: 'back.out(2)',
          stagger: 0.06,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: list, start: 'top 90%', once: true },
        });
      });
      $('introPoints').forEach((list) => {
        gsap.from(list.children, {
          autoAlpha: 0,
          x: -40,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.12,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: list, start: 'top 85%', once: true },
        });
      });

      /* Stats: divider lines draw in */
      $('stats').forEach((stats) => {
        gsap.from(stats, {
          clipPath: 'inset(0 100% 0 0)',
          duration: 1.4,
          ease: 'expo.inOut',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: stats, start: 'top 90%', once: true },
        });
      });

      /* Service cards: photo zooms out as the card scrolls through */
      $('cardImg').forEach((img) => {
        gsap.fromTo(
          img,
          { '--dd-zoom': 1.18 },
          {
            '--dd-zoom': 1,
            ease: 'none',
            scrollTrigger: { trigger: img.closest(`.${styles.card}`) ?? img, start: 'top bottom', end: 'center center', scrub: true },
          }
        );
      });

      /* Service cards: 3D tilt that follows the mouse (desktop) */
      if (fine) {
        $('cardMedia').forEach((media) => {
          const card = media.closest<HTMLElement>(`.${styles.card}`);
          if (!card) return;
          gsap.set(media, { transformPerspective: 700 });
          const rx = gsap.quickTo(media, 'rotationX', { duration: 0.6, ease: 'power3.out' });
          const ry = gsap.quickTo(media, 'rotationY', { duration: 0.6, ease: 'power3.out' });
          const move = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 12);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          card.addEventListener('pointermove', move);
          card.addEventListener('pointerleave', leave);
          cleanups.push(() => {
            card.removeEventListener('pointermove', move);
            card.removeEventListener('pointerleave', leave);
          });
        });
      }

      /* Process: the wide photo opens from the centre, then the steps run in order */
      $('processMedia').forEach((media) => {
        gsap.fromTo(
          media,
          { clipPath: 'inset(0% 18% 0% 18% round 20px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 20px)',
            ease: 'none',
            scrollTrigger: { trigger: media, start: 'top 95%', end: 'top 30%', scrub: 0.6 },
          }
        );
      });
      $('process').forEach((list) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: list, start: 'top 80%', once: true } });
        Array.from(list.children).forEach((step, i) => {
          const num = step.querySelector(`.${styles.stepNum}`);
          const fill = step.querySelector(`.${styles.stepFill}`);
          if (num) {
            tl.from(
              num,
              { scale: 0, rotation: -90, duration: 0.55, ease: 'back.out(2.2)', clearProps: 'transform' },
              i === 0 ? 0 : '-=0.15'
            );
          }
          if (fill) tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.inOut' });
        });
      });

      /* Why panel: glow follows the mouse, ticks pop in one by one */
      $('why').forEach((panel) => {
        const glow = panel.querySelector<HTMLElement>(`.${styles.whyGlow}`);
        if (glow && fine) {
          const gx = gsap.quickTo(glow, '--dd-gx', { duration: 1.2, ease: 'power3.out' });
          const gy = gsap.quickTo(glow, '--dd-gy', { duration: 1.2, ease: 'power3.out' });
          const move = (e: PointerEvent) => {
            const r = panel.getBoundingClientRect();
            gx(e.clientX - r.left - r.width * 0.15);
            gy(e.clientY - r.top);
          };
          panel.addEventListener('pointermove', move);
          cleanups.push(() => panel.removeEventListener('pointermove', move));
        }
        gsap.from($('advCheck', panel), {
          scale: 0,
          rotation: -180,
          duration: 0.6,
          ease: 'back.out(2.5)',
          stagger: 0.1,
          clearProps: 'transform',
          scrollTrigger: { trigger: panel, start: 'top 60%', once: true },
        });
      });

      /* Measure: list rows slide in */
      $('measureCard').forEach((card, i) => {
        gsap.from(card.querySelectorAll('li'), {
          autoAlpha: 0,
          x: 24,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.07,
          delay: i * 0.15,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: card, start: 'top 85%', once: true },
        });
      });

      /* Checklist numbers flip up, offer box wipes open */
      $('checkNum').forEach((num) => {
        gsap.from(num, {
          autoAlpha: 0,
          yPercent: 100,
          rotationX: -90,
          duration: 0.7,
          ease: 'back.out(1.8)',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: num, start: 'top 90%', once: true },
        });
      });
      $('startup').forEach((box) => {
        gsap.fromTo(
          box,
          { clipPath: 'inset(100% 0% 0% 0% round 20px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 20px)',
            duration: 1.3,
            ease: 'expo.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: box, start: 'top 85%', once: true },
          }
        );
      });
    }, root);

    // Images inside may still be loading; recalc trigger positions once they settle.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      window.clearTimeout(refresh);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [rootRef, styles]);
}
