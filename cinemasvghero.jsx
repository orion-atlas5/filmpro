

    import React, { useEffect, useRef } from 'react';
    import gsap from 'gsap';
    
    export default function CinemaSvgHero({ onWatchReel }) {
      const heroRef = useRef(null);
    
      useEffect(() => {
        const ctx = gsap.context(() => {
          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
          // 1. Draw the SVG viewfinder border & crosshair lines
          tl.fromTo(
            '.svg-draw-line',
            { strokeDashoffset: 1000 },
            { strokeDashoffset: 0, duration: 1.4, stagger: 0.1 }
          )
            // 2. Slide the SVG headline text up from inside its <clipPath> mask
            .from(
              '.svg-title-reveal',
              {
                y: 110,
                duration: 0.9,
                stagger: 0.14,
                ease: 'power4.out',
              },
              '-=0.9'
            )
            // 3. Fade in subtle metadata and CTA button
            .from(
              '.hero-meta',
              {
                opacity: 0,
                y: 16,
                duration: 0.7,
                stagger: 0.1,
              },
              '-=0.4'
            );
        }, heroRef);
    
        return () => ctx.revert();
      }, []);
    
      return (
        <section
          ref={heroRef}
          className="relative min-h-screen w-full bg-neutral-950 text-neutral-100 flex flex-col justify-between p-6 md:p-14 overflow-hidden select-none"
        >
          {/* Top Bar Metadata */}
          <div className="hero-meta flex justify-between items-center text-[11px] font-mono tracking-[0.25em] uppercase text-neutral-400 z-10">
            <span>35MM / ANAMORPHIC</span>
            <span className="text-amber-400">● REC — 24 FPS</span>
            <span>NY / LA</span>
          </div>
    
          {/* Center SVG Hero Typography & Viewfinder Frame */}
          <div className="relative z-10 w-full max-w-6xl mx-auto my-auto">
            <svg
              viewBox="0 0 1200 440"
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label="Vance and Mercer Directing Duo"
            >
              <defs>
                {/* Clip paths create crisp, zero-blur horizontal mask lines */}
                <clipPath id="line-1-mask">
                  <rect x="0" y="55" width="1200" height="125" />
                </clipPath>
                <clipPath id="line-2-mask">
                  <rect x="0" y="185" width="1200" height="125" />
                </clipPath>
                <clipPath id="line-3-mask">
                  <rect x="0" y="315" width="1200" height="90" />
                </clipPath>
              </defs>
    
              {/* Animated SVG Viewfinder Corner Brackets */}
              <path
                d="M 10 60 L 10 10 L 60 10"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2"
                strokeDasharray="1000"
                className="svg-draw-line"
              />
              <path
                d="M 1140 10 L 1190 10 L 1190 60"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2"
                strokeDasharray="1000"
                className="svg-draw-line"
              />
              <path
                d="M 10 380 L 10 430 L 60 430"
                fill="none"
                stroke="#525252"
                strokeWidth="2"
                strokeDasharray="1000"
                className="svg-draw-line"
              />
              <path
                d="M 1140 430 L 1190 430 L 1190 380"
                fill="none"
                stroke="#525252"
                strokeWidth="2"
                strokeDasharray="1000"
                className="svg-draw-line"
              />
    
              {/* Center Registration Crosshair */}
              <line
                x1="590"
                y1="25"
                x2="610"
                y2="25"
                stroke="#525252"
                strokeWidth="1.5"
                strokeDasharray="1000"
                className="svg-draw-line"
              />
              <line
                x1="600"
                y1="15"
                x2="600"
                y2="35"
                stroke="#525252"
                strokeWidth="1.5"
                strokeDasharray="1000"
                className="svg-draw-line"
              />
    
              {/* LINE 1: Solid Editorial Display Text */}
              <g clipPath="url(#line-1-mask)">
                <text
                  x="40"
                  y="162"
                  fill="#f5f5f5"
                  className="svg-title-reveal font-sans font-bold uppercase tracking-tight"
                  style={{ fontSize: '116px' }}
                >
                  VANCE &amp; MERCER
                </text>
              </g>
    
              {/* LINE 2: Hollow SVG Stroke Text (Cinema Title Card Vibe) */}
              <g clipPath="url(#line-2-mask)">
                <text
                  x="40"
                  y="292"
                  fill="transparent"
                  stroke="#a3a3a3"
                  strokeWidth="1.75"
                  className="svg-title-reveal font-sans font-bold uppercase tracking-tight"
                  style={{ fontSize: '116px' }}
                >
                  FILM &amp; TELEVISION
                </text>
              </g>
    
              {/* LINE 3: Subhead Tagline */}
              <g clipPath="url(#line-3-mask)">
                <text
                  x="44"
                  y="368"
                  fill="#fbbf24"
                  className="svg-title-reveal font-mono uppercase tracking-[0.28em]"
                  style={{ fontSize: '22px' }}
                >
                  DIRECTING DUO — NARRATIVE • SERIES • COMMERCIAL
                </text>
              </g>
            </svg>
          </div>
    
          {/* Bottom CTA & Scroll Cue */}
          <div className="hero-meta z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-neutral-800 pt-6">
            <div className="flex items-center gap-6">
              <button
                onClick={onWatchReel}
                className="bg-amber-400 text-neutral-950 px-6 py-3.5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-white transition-colors"
              >
                ▶ Play Director Reel (02:14)
              </button>
              <a
                href="#press"
                className="text-xs tracking-[0.2em] uppercase text-neutral-300 hover:text-white transition"
              >
                Press &amp; EPK ↗
              </a>
            </div>
    
            <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
              Scroll for Selected Work ↓
            </p>
          </div>
        </section>
      );
    }
