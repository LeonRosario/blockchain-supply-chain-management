"use client";

import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import GlyphPortal from "@/components/ui/glyph-portal";

const settings = {
  word: "TRACE",
  scrollLength: 2.4,
  interactive: true,
  annotations: false,
};
const family = '"Bricolage Grotesque", Arial, sans-serif';
let fontLoad: Promise<FontFace[]> | undefined;

/**
 * Landing-page demonstration of GlyphPortal, themed for SupplyChain.
 * The component itself never fetches a font; this demo waits for the
 * already-linked Bricolage Grotesque face before mounting so the glyph
 * geometry stays stable for the whole scroll.
 */
export default function GlyphPortalDemo(props: Partial<typeof settings>) {
  const s = { ...settings, ...props };
  const [face, setFace] = useState<string | null>(null);

  useEffect(() => {
    let settled = false;
    const finish = (value: string) => {
      if (!settled) {
        settled = true;
        setFace(value);
      }
    };

    fontLoad ??= document.fonts.load('700 100px "Bricolage Grotesque"', settings.word);
    const timeout = window.setTimeout(() => finish("Arial, sans-serif"), 1600);
    void fontLoad.then(
      () => finish(family),
      () => finish("Arial, sans-serif"),
    );

    return () => {
      settled = true;
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      data-glyph-demo
      data-lenis-prevent
      role="region"
      aria-label="Trace — an interactive supply-chain journey. Scroll to step inside."
      tabIndex={0}
      style={{
        width: "100%",
        height: "min(720px, 100svh)",
        overflowY: "auto",
        background: "#f8f4f1",
        containerType: "inline-size",
        fontFamily: face ?? "Arial, sans-serif",
      }}
    >
      <style>{`
        [data-glyph-demo] [data-gp-caption]{inset:calc(var(--gp-word-bottom,50%) + 82px) 24px auto;justify-content:center;}
        [data-glyph-demo] [data-gp-hint]{display:none;}
        [data-glyph-demo] [data-gp-enter]{min-height:46px;padding:0 20px;gap:28px;background:#142b22;border:1px solid #10261d;border-radius:10px;color:#fff;font-size:13px;font-weight:600;letter-spacing:.01em;box-shadow:0 1px 2px #10261d1a;transition:background .18s,box-shadow .18s;}
        [data-glyph-demo] [data-gp-enter]:hover{background:#204434;box-shadow:0 3px 8px #10261d18;}
        [data-glyph-demo] [data-gp-enter]:focus-visible{outline:2px solid #7ce1ff;outline-offset:4px;}
        [data-glyph-demo] [data-gp-touch-picker]{top:auto;bottom:18px;left:50%;}
        [data-glyph-demo] [data-gp-select]{border-color:transparent;border-radius:8px;font-size:12px;color:#626964;}
        [data-glyph-header]{position:absolute;inset:clamp(24px,4.5cqw,48px) clamp(24px,5cqw,64px) auto;display:flex;align-items:center;justify-content:space-between;gap:20px;color:#18251e;}
        [data-glyph-logo]{display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:700;letter-spacing:-.02em;color:#18251e;}
        [data-glyph-category]{font-family:"DM Mono",ui-monospace,monospace;font-size:10px;line-height:1.5;letter-spacing:.12em;text-transform:uppercase;color:#5f655f;}
        [data-glyph-eyebrow]{position:absolute;inset:auto 24px calc(100% - var(--gp-word-top,35%) + 32px);margin:0;text-align:center;font-family:"DM Mono",ui-monospace,monospace;font-size:11px;font-weight:400;line-height:1.5;letter-spacing:.14em;text-transform:uppercase;color:#5f655f;}
        [data-glyph-support]{position:absolute;inset:calc(var(--gp-word-bottom,50%) + 32px) 24px auto;margin:0;text-align:center;font-size:16px;font-weight:400;line-height:1.5;color:#5f655f;}
        [data-glyph-scroll]{position:absolute;inset:auto 24px 7%;text-align:center;color:#616760;font-family:"DM Mono",ui-monospace,monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;}
        @media(any-pointer:coarse){[data-glyph-scroll]{bottom:13%;}}
        @container(max-width:450px){[data-glyph-category]{display:none;}[data-glyph-eyebrow]{font-size:10px;}[data-glyph-support]{font-size:14px;}[data-glyph-demo] [data-gp-caption]{top:calc(var(--gp-word-bottom,50%) + 76px);}}
        @media(max-height:479px){[data-glyph-header]{top:18px;}[data-glyph-support]{top:calc(var(--gp-word-bottom,50%) + 16px);}[data-glyph-demo] [data-gp-caption]{top:calc(var(--gp-word-bottom,50%) + 60px);}[data-glyph-scroll]{display:none;}}
        [data-glyph-demo] [data-gp-content]{padding:5.5rem clamp(1.25rem,5cqw,5rem) 6.5rem;font-family:inherit;background:linear-gradient(180deg,rgba(9,48,35,0) 0%,rgba(9,48,35,.55) 22%,rgba(9,48,35,.9) 100%);}
        [data-glyph-demo] section,[data-glyph-demo] [data-gp-caption]{font-family:inherit;}
        [data-glyph-demo]{scrollbar-width:thin;scrollbar-color:rgba(18,10,11,.22) transparent;}
        [data-glyph-demo]::-webkit-scrollbar{width:8px;}
        [data-glyph-demo]::-webkit-scrollbar-track{background:transparent;}
        [data-glyph-demo]::-webkit-scrollbar-thumb{background:rgba(18,10,11,.22);border-radius:999px;}
        [data-glyph-bg]{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.55) brightness(.42);transform:scale(var(--gp-field-scale,1));}
        [data-glyph-bg-tint]{position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,rgba(11,59,42,.2),rgba(5,30,22,.62) 70%),linear-gradient(180deg,rgba(6,32,24,.35) 0%,rgba(8,40,29,.5) 55%,rgba(4,26,19,.82) 100%);}
        [data-glyph-copy]{display:flex;width:min(100%,80rem);margin:auto;flex-direction:column;align-items:flex-start;gap:clamp(2rem,5svh,3.5rem);}
        [data-glyph-copy] h2{max-width:48rem;margin:0;color:inherit;font-family:var(--font-display,"Bricolage Grotesque",sans-serif);font-size:clamp(1.75rem,1.1rem + 2.1cqw,2.25rem);font-weight:500;line-height:1.25;letter-spacing:-.02em;text-wrap:balance;}
        [data-glyph-features]{display:grid;width:100%;grid-template-columns:1fr;gap:1.75rem;}
        [data-glyph-feature]{border-top:1px solid rgba(248,244,241,.22);padding-top:1.1rem;}
        [data-glyph-feature] h3{margin:0;color:inherit;font-size:1.125rem;font-weight:600;line-height:1.2;letter-spacing:0;}
        [data-glyph-feature] p{margin:.55rem 0 0;color:rgba(248,244,241,.78);font-size:.9375rem;line-height:1.55;}
        [data-glyph-no]{display:inline-block;margin-right:.7rem;color:rgba(248,244,241,.65);font-family:"DM Mono",ui-monospace,monospace;font-size:.75rem;font-weight:500;letter-spacing:.08em;transform:translateY(-.1em);}
        @container(min-width:768px){[data-glyph-features]{grid-template-columns:repeat(3,minmax(0,1fr));gap:3.5rem;}}
      `}</style>

      {face ? (
        <GlyphPortal
          word={s.word}
          fontFamily={face}
          fontWeight={700}
          scrollLength={s.scrollLength}
          interactive={s.interactive}
          annotations={s.annotations}
          enterLabel="Open the journey"
          style={{
            fontFamily: face,
            "--gp-paper": "#f8f4f1",
            "--gp-ink": "#120a0b",
            "--gp-field": "#0b3b2a",
            "--gp-foreground": "#f8f4f1",
          }}
          background={
            <>
              <img
                data-glyph-bg
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2400&q=80"
                alt=""
                aria-hidden="true"
                draggable={false}
              />
              <div data-glyph-bg-tint aria-hidden="true" />
            </>
          }
          front={
            <>
              <div data-glyph-header>
                <span data-glyph-logo>
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  supplychain.
                </span>
                <span data-glyph-category>Chain of custody, mapped</span>
              </div>
              <p data-glyph-eyebrow>Every product leaves a trail.</p>
              <p data-glyph-support>Follow one from origin to verification.</p>
              <span data-glyph-scroll>Scroll to step inside ↓</span>
            </>
          }
        >
          <div data-glyph-copy>
            <h2>The record travels with the product — from factory floor to front door.</h2>
            <div data-glyph-features>
              <div data-glyph-feature>
                <h3>
                  <span data-glyph-no>01</span>
                  Origin recorded
                </h3>
                <p>Batches, SKUs, and manufacturing details enter one searchable registry.</p>
              </div>
              <div data-glyph-feature>
                <h3>
                  <span data-glyph-no>02</span>
                  Custody tracked
                </h3>
                <p>Every shipment stage and warehouse handoff leaves a timestamped trail.</p>
              </div>
              <div data-glyph-feature>
                <h3>
                  <span data-glyph-no>03</span>
                  Verified on-chain
                </h3>
                <p>Scan a QR code, then confirm authenticity against a live blockchain service.</p>
              </div>
            </div>
          </div>
        </GlyphPortal>
      ) : (
        <div
          role="status"
          style={{
            height: "100%",
            display: "grid",
            placeItems: "center",
            color: "#5c605c",
            fontFamily: family,
            fontSize: 12,
          }}
        >
          Loading type…
        </div>
      )}
    </div>
  );
}
