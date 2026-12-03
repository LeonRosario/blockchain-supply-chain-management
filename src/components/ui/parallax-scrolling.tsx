'use client';

import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, type LucideIcon } from 'lucide-react';
import { cn } from '@/utils';

export interface ParallaxLayer {
  /** Stable key used for the layer and its journey entry. */
  id: string;
  image: string;
  imageSrcSet?: string;
  alt: string;
  sizes?: string;
  objectPosition?: string;
  priority?: boolean;
  /** e.g. "01" */
  stage?: string;
  label?: string;
  caption?: string;
  icon?: LucideIcon;
  /**
   * How far the layer travels with the scroll, as a fraction of the
   * viewport. Lower values sit visually closer to the reader.
   */
  depth?: number;
  /** Optional artwork rendered above the photograph (network, HUD, etc.). */
  overlay?: ReactNode;
  className?: string;
  imageClassName?: string;
}

export interface ParallaxScrollingProps {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  /** Full-bleed origin scene behind the composition. */
  background: ParallaxLayer;
  /** Up to three foreground scenes in the layered collage. */
  panels: ParallaxLayer[];
  className?: string;
  contentClassName?: string;
  /** Opt in to Lenis. It shares one instance and is removed on unmount. */
  smoothScroll?: boolean;
  ariaLabel?: string;
}

const PANEL_LAYOUTS = [
  'lg:right-0 lg:top-0 lg:h-[58%] lg:w-[82%]',
  'lg:left-0 lg:top-[35%] lg:h-[46%] lg:w-[68%]',
  'lg:right-[3%] lg:bottom-0 lg:h-[33%] lg:w-[56%]',
] as const;

/*
 * Smooth scrolling is opt-in and shared. A route change unmounts the landing
 * page, so the instance, ticker, and scroll listener are all torn down here.
 */
let sharedLenis: Lenis | null = null;
let lenisUsers = 0;
let lenisTicker: ((time: number) => void) | null = null;
let lenisScrollHandler: (() => void) | null = null;
let lenisOwned = false;

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function releaseSmoothScroll() {
  lenisUsers = Math.max(0, lenisUsers - 1);
  if (lenisUsers > 0) return;

  if (!lenisOwned) {
    sharedLenis = null;
    return;
  }

  if (lenisTicker) gsap.ticker.remove(lenisTicker);
  if (sharedLenis && lenisScrollHandler) {
    sharedLenis.off('scroll', lenisScrollHandler);
  }
  sharedLenis?.destroy();

  sharedLenis = null;
  lenisTicker = null;
  lenisScrollHandler = null;
  lenisOwned = false;

  document.documentElement.classList.remove(
    'lenis',
    'lenis-smooth',
    'lenis-scrolling',
    'lenis-stopped',
  );
}

function acquireSmoothScroll(): () => void {
  if (typeof window === 'undefined' || prefersReducedMotion()) {
    return () => {};
  }

  lenisUsers += 1;

  if (sharedLenis) return releaseSmoothScroll;

  // Another Lenis integration already owns the document. Never stack a second.
  if (document.documentElement.classList.contains('lenis')) {
    return () => {
      lenisUsers = Math.max(0, lenisUsers - 1);
    };
  }

  const instance = new Lenis({
    lerp: 0.09,
    smoothWheel: true,
    syncTouch: false,
    autoRaf: false,
    anchors: true,
    respectReducedMotion: true,
  });
  const onScroll = () => ScrollTrigger.update();
  const tick = (time: number) => instance.raf(time * 1000);

  instance.on('scroll', onScroll);
  gsap.ticker.add(tick);

  sharedLenis = instance;
  lenisTicker = tick;
  lenisScrollHandler = onScroll;
  lenisOwned = true;

  return releaseSmoothScroll;
}

/**
 * ParallaxScrolling — a full-screen, scroll-linked origin story.
 *
 * One oversized background scene and up to three foreground image panels move
 * at independent speeds while the hero leaves the viewport. The effect is
 * driven by a single scrubbed ScrollTrigger, so nothing animates on its own.
 */
export default function ParallaxScrolling({
  id,
  eyebrow,
  title,
  description,
  actions,
  note,
  background,
  panels,
  className,
  contentClassName,
  smoothScroll = false,
  ariaLabel,
}: ParallaxScrollingProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const titleId = `${uid}-title`;
  const rootRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backgroundLayerRef = useRef<HTMLDivElement>(null);
  const backgroundImageRef = useRef<HTMLImageElement>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const cueRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const stopLenis = smoothScroll ? acquireSmoothScroll() : () => {};
    const mm = gsap.matchMedia();
    let cancelled = false;
    let refreshFrame = 0;

    mm.add(
      {
        desktop: '(min-width: 1024px)',
        mobile: '(max-width: 1023px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { desktop, reduceMotion } = context.conditions as {
          desktop: boolean;
          reduceMotion: boolean;
        };

        if (reduceMotion) return;

        const travel = () => window.innerHeight;
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root,
            start: 'top top+=80',
            end: 'bottom top+=80',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        if (backgroundLayerRef.current) {
          timeline.to(
            backgroundLayerRef.current,
            {
              y: () =>
                travel() * (desktop ? (background.depth ?? 0.16) : 0.08),
              duration: 1,
            },
            0,
          );
        }

        if (backgroundImageRef.current) {
          timeline.to(
            backgroundImageRef.current,
            { scale: 1.07, duration: 1 },
            0,
          );
        }

        if (contentRef.current) {
          timeline.to(
            contentRef.current,
            {
              y: () => travel() * (desktop ? 0.022 : 0.012),
              duration: 1,
            },
            0,
          );
        }

        panels.forEach((panel, index) => {
          const element = panelRefs.current[index];
          if (!element) return;

          const requested = panel.depth ?? 0.1 - index * 0.025;
          const depth = desktop ? requested : Math.min(requested, 0.035);

          timeline.to(
            element,
            { y: () => travel() * depth, duration: 1 },
            0,
          );
        });

        if (cueRef.current) {
          timeline.to(
            cueRef.current,
            { autoAlpha: 0, y: 10, duration: 0.2 },
            0,
          );
        }

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      },
    );

    const refresh = () => {
      window.cancelAnimationFrame(refreshFrame);
      refreshFrame = window.requestAnimationFrame(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    };
    const onLoad = () => refresh();

    window.addEventListener('load', onLoad, { once: true });
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) refresh();
      });
    }
    refresh();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(refreshFrame);
      window.removeEventListener('load', onLoad);
      mm.revert();
      stopLenis();
    };
  }, [background.depth, panels, smoothScroll]);

  const journey = [background, ...panels];

  return (
    <section
      ref={rootRef}
      id={id}
      aria-labelledby={ariaLabel ? undefined : titleId}
      aria-label={ariaLabel}
      className={cn(
        'relative isolate overflow-hidden bg-[#03110c] text-[#f8f4f1]',
        className,
      )}
    >
      {/* Origin scene */}
      <div
        ref={backgroundLayerRef}
        className="absolute inset-x-0 -top-[22%] h-[144%] will-change-transform"
      >
        <img
          ref={backgroundImageRef}
          src={background.image}
          srcSet={background.imageSrcSet}
          sizes={background.sizes ?? '100vw'}
          alt={background.alt}
          loading={background.priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={background.priority ? 'high' : 'auto'}
          draggable={false}
          className={cn(
            'h-full w-full origin-center object-cover saturate-[0.8] contrast-[1.04]',
            background.imageClassName,
          )}
          style={{ objectPosition: background.objectPosition }}
        />
      </div>

      {/* Cinematic tint, readability gradient, and a quiet technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#03110c]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(3,17,12,0.96) 0%, rgba(3,17,12,0.86) 38%, rgba(3,17,12,0.34) 72%, rgba(3,17,12,0.62) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(3,17,12,0.82) 0%, rgba(3,17,12,0.16) 34%, rgba(3,17,12,0.9) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(167,243,208,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(167,243,208,0.35) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse at 60% 40%, black 0%, transparent 74%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at 60% 40%, black 0%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-[-10rem] h-[38rem] w-[38rem] rounded-full bg-emerald-400/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4.75rem)] w-full max-w-7xl flex-col px-4 pb-6 pt-10 sm:min-h-[calc(100svh-5rem)] sm:px-6 sm:pb-8 sm:pt-12 lg:pt-14">
        <div className="grid flex-1 items-center gap-10 py-8 sm:py-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:py-8">
          <div
            ref={contentRef}
            className={cn('relative z-20 max-w-2xl', contentClassName)}
          >
            {eyebrow ? (
              <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-3 py-1.5 font-mono text-[9px] font-medium uppercase leading-none tracking-[0.16em] text-emerald-200/90 backdrop-blur-sm sm:px-3.5 sm:text-[10px]">
                <span aria-hidden="true" className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
                </span>
                {eyebrow}
              </p>
            ) : null}

            <h1
              id={titleId}
              className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,5.8vw,4.9rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-balance text-[#faf7ee] sm:mt-6"
            >
              {title}
            </h1>

            {description ? (
              <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-[#f8f4f1]/70 sm:mt-6 sm:text-lg">
                {description}
              </p>
            ) : null}

            {actions ? (
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
                {actions}
              </div>
            ) : null}

            {note ? (
              <div className="mt-5 flex max-w-xl items-start gap-2 text-[11px] leading-relaxed text-[#f8f4f1]/50 sm:text-xs">
                {note}
              </div>
            ) : null}
          </div>

          {/* Foreground layers */}
          <div className="relative mx-auto flex w-full max-w-md gap-2 sm:max-w-2xl sm:gap-3 lg:block lg:h-[clamp(28rem,58vh,38rem)] lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 hidden rounded-[3rem] bg-emerald-400/[0.07] blur-3xl lg:block"
            />

            {panels.map((panel, index) => {
              const Icon = panel.icon;
              const layout =
                PANEL_LAYOUTS[Math.min(index, PANEL_LAYOUTS.length - 1)];

              return (
                <article
                  key={panel.id}
                  ref={(element) => {
                    panelRefs.current[index] = element;
                  }}
                  className={cn(
                    'group relative aspect-[3/4] min-w-0 flex-1 overflow-hidden rounded-2xl bg-[#0a2118] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)] ring-1 ring-white/10 will-change-transform',
                    'lg:absolute lg:aspect-auto lg:rounded-[1.75rem]',
                    layout,
                    panel.className,
                  )}
                >
                  <img
                    src={panel.image}
                    srcSet={panel.imageSrcSet}
                    sizes={panel.sizes ?? '(min-width: 1024px) 38vw, 32vw'}
                    alt={panel.alt}
                    loading={panel.priority ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={panel.priority ? 'high' : 'auto'}
                    draggable={false}
                    className={cn(
                      'absolute inset-0 h-full w-full object-cover saturate-[0.82] contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.03]',
                      panel.imageClassName,
                    )}
                    style={{ objectPosition: panel.objectPosition }}
                  />

                  {panel.overlay ? (
                    <div className="absolute inset-0 z-[2]">{panel.overlay}</div>
                  ) : null}

                  <span className="absolute left-2 top-2 z-10 rounded-full border border-white/15 bg-[#03110c]/60 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-emerald-200 backdrop-blur-sm sm:hidden">
                    {panel.stage ?? String(index + 2).padStart(2, '0')}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 z-10 hidden bg-gradient-to-t from-[#03110c] via-[#03110c]/65 to-transparent p-3 pt-10 sm:block sm:p-4 sm:pt-14 lg:p-5">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-emerald-200/80">
                        {panel.stage ?? String(index + 2).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px w-3 shrink-0 bg-emerald-300/40"
                      />
                      {Icon ? (
                        <Icon
                          aria-hidden="true"
                          className="h-3 w-3 shrink-0 text-emerald-300/70"
                        />
                      ) : null}
                      <span className="truncate text-[10px] font-semibold text-white/90 lg:text-xs">
                        {panel.label ?? panel.id}
                      </span>
                    </div>
                    {panel.caption ? (
                      <p className="mt-1 hidden text-[10px] leading-snug text-white/50 lg:block">
                        {panel.caption}
                      </p>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Journey rail */}
        <div className="mt-8 border-t border-white/10 pt-4 sm:mt-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <ol
              aria-label="Product journey stages"
              className="flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:gap-x-5"
            >
              {journey.map((layer, index) => {
                const Icon = layer.icon;

                return (
                  <li key={layer.id} className="flex items-center gap-2">
                    <span className="flex h-6 min-w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-1.5 font-mono text-[9px] text-emerald-200/90">
                      {layer.stage ?? String(index + 1).padStart(2, '0')}
                    </span>
                    {Icon ? (
                      <Icon
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-emerald-300/70"
                      />
                    ) : null}
                    <span className="text-[11px] font-medium text-white/65 sm:text-xs">
                      {layer.label ?? layer.id}
                    </span>
                    {index < journey.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="hidden h-px w-6 bg-gradient-to-r from-emerald-300/35 to-white/0 sm:block"
                      />
                    ) : null}
                  </li>
                );
              })}
            </ol>

            <span
              ref={cueRef}
              className="ml-auto hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/40 sm:inline-flex"
            >
              Scroll to explore
              <ArrowDown
                aria-hidden="true"
                className="h-3.5 w-3.5 animate-bounce text-emerald-300/70"
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
