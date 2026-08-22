import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { systems, outcomes, type SystemItem } from "./data";
import { OrbitRing } from "./OrbitRing";
import portrait from "@/assets/portrait.jpg";

/** Splits a string into per-word / per-char spans so GSAP can animate letters
 *  while the full sentence stays as real, crawlable text in the DOM. */
function SplitHeadline({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap">
          {word.split("").map((char, c) => (
            <span key={c} className="inline-block overflow-hidden align-bottom">
              <span data-char className="inline-block will-change-transform">
                {char}
              </span>
            </span>
          ))}
          {w < text.split(" ").length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

function SystemCard({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: SystemItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const Icon = item.icon;
  const alignRight = item.side === "left";
  return (
    <button
      type="button"
      data-node
      data-index={index}
      onClick={onToggle}
      aria-expanded={isOpen}
      className={[
        "group relative flex w-full items-start gap-4 rounded-2xl border border-transparent p-3 text-left transition-colors duration-300",
        "hover:border-border hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        alignRight ? "lg:flex-row-reverse lg:text-right" : "",
      ].join(" ")}
    >
      <span
        data-icon-shell
        className="relative mt-0.5 grid size-14 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground shadow-[0_10px_24px_-12px_oklch(0.4_0.05_145_/_0.55)] transition-transform duration-500 group-hover:scale-110"
      >
        <span
          data-icon-halo
          className="absolute inset-0 rounded-full border border-gold/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span data-icon-pop className="inline-block will-change-transform">
          <Icon data-icon-glyph className="size-6 stroke-[1.4]" aria-hidden="true" />
        </span>
      </span>

      <span className="min-w-0 flex-1">
        <span
          data-card-label
          className="eyebrow block text-primary transition-colors duration-300 group-hover:text-sage-deep"
        >
          {item.label}
        </span>
        <span
          data-collapse
          className="block overflow-hidden lg:!h-auto lg:!opacity-100"
          style={{ willChange: "height" }}
        >
          <span
            data-card-body
            className="mt-1.5 block text-[0.9rem] leading-relaxed text-muted-foreground"
          >
            {item.body}
          </span>
        </span>
        <span
          data-underline
          className={[
            "mt-2 block h-px w-0 bg-gold transition-[width] duration-500 group-hover:w-full",
            alignRight ? "lg:ml-auto" : "",
          ].join(" ")}
        />
      </span>
    </button>
  );
}

export function WholeBodySection() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>("brain");

  // Mobile-only accordion collapse. Text always stays in the DOM for SEO.
  useEffect(() => {
    if (!root.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mm = gsap.matchMedia();
    mm.add("(max-width: 1023px)", () => {
      const nodes = root.current!.querySelectorAll<HTMLElement>("[data-node]");
      nodes.forEach((node) => {
        const panel = node.querySelector<HTMLElement>("[data-collapse]");
        if (!panel) return;
        const isOpen = node.getAttribute("aria-expanded") === "true";
        gsap.to(panel, {
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
          duration: 0.55,
          ease: "power3.inOut",
        });
      });
    });
    return () => mm.revert();
  }, [open]);

  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // ---- endless motion: orbit rings ----
      gsap.to('[data-orbit="slow"]', {
        rotate: 360,
        duration: 90,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
      gsap.to('[data-orbit="fast"]', {
        rotate: -360,
        duration: 34,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
      gsap.to('[data-orbit="dots"]', {
        rotate: 360,
        duration: 160,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
      // The whole ring cluster also breathes gently, forever, so everything
      // around the portrait always reads as in motion — never a static frame.
      gsap.to("[data-orbit-wrap]", {
        scale: 1.035,
        duration: 4.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        transformOrigin: "50% 50%",
      });

      // ---- endless motion: every icon breathes + drifts, forever ----
      gsap.utils.toArray<HTMLElement>("[data-icon-shell]").forEach((shell, i) => {
        gsap.to(shell, {
          y: i % 2 ? 7 : -7,
          duration: 3.2 + (i % 4) * 0.45,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: i * 0.12,
        });
        const glyph = shell.querySelector("[data-icon-glyph]");
        if (glyph) {
          // Never-stopping, barely-there motion: one full, slow, silent turn —
          // deliberately subtle so it reads as "alive," not as a spinner.
          gsap.to(glyph, {
            rotate: i % 2 ? 360 : -360,
            duration: 30 + (i % 5) * 6,
            ease: "none",
            repeat: -1,
            transformOrigin: "50% 50%",
          });
          gsap.to(glyph, {
            scale: 1.08,
            duration: 1.9 + (i % 4) * 0.3,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: i * 0.11,
          });
        }

        const halo = shell.querySelector("[data-icon-halo]");
        if (halo) {
          gsap.to(halo, {
            scale: 1.35,
            opacity: 0,
            duration: 2.6,
            ease: "power2.out",
            repeat: -1,
            delay: 0.35 + i * 0.25,
            startAt: { scale: 1, opacity: 0.55 },
          });
        }
      });

      // ---- icons: a distinctive pop as each one first scrolls into view,
      // separate from the endless spin above (different element, so the two
      // never fight for the same transform). ----
      gsap.utils.toArray<HTMLElement>("[data-icon-pop]").forEach((pop, i) => {
        gsap.from(pop, {
          scale: 0.15,
          rotate: i % 2 ? 150 : -150,
          opacity: 0,
          duration: 0.85,
          ease: "back.out(1.8)",
          scrollTrigger: { trigger: pop, start: "top 92%" },
        });
      });

      // ---- headline reveal ----
      gsap.from("[data-char]", {
        yPercent: 118,
        rotate: 6,
        duration: 1,
        ease: "expo.out",
        stagger: { each: 0.018, from: "start" },
        scrollTrigger: { trigger: "[data-headline]", start: "top 85%" },
      });
      gsap.from("[data-rule]", {
        scaleX: 0,
        duration: 1.1,
        ease: "expo.out",
        delay: 0.25,
        transformOrigin: "50% 50%",
        scrollTrigger: { trigger: "[data-headline]", start: "top 85%" },
      });
      gsap.from("[data-lede]", {
        y: 22,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.35,
        scrollTrigger: { trigger: "[data-headline]", start: "top 85%" },
      });

      // ---- portrait: scale in, then subtle scroll parallax ----
      gsap.from("[data-portrait]", {
        scale: 0.86,
        opacity: 0,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-stage]", start: "top 80%" },
      });
      gsap.to("[data-portrait-inner]", {
        yPercent: -7,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-stage]",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // ---- nodes fly in from their own side, staggered around the circle ----
      gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
        const fromLeft = node.closest("[data-col='left']") !== null;
        gsap.from(node, {
          x: fromLeft ? -60 : 60,
          y: 26,
          rotate: fromLeft ? -3 : 3,
          scale: 0.94,
          opacity: 0,
          filter: "blur(6px)",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 92%" },
        });
      });

      // ---- card copy follows each card with a short, readable cascade ----
      gsap.from("[data-card-label]", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-stage]", start: "top 88%" },
      });
      gsap.from("[data-card-body]", {
        y: 14,
        opacity: 0,
        duration: 0.8,
        delay: 0.12,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-stage]", start: "top 88%" },
      });

      // ---- bottom band ----
      gsap.from("[data-band-arc]", {
        scaleX: 0.7,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        transformOrigin: "50% 100%",
        scrollTrigger: { trigger: "[data-band]", start: "top 88%" },
      });
      gsap.from("[data-outcome]", {
        y: 46,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.14,
        scrollTrigger: { trigger: "[data-band]", start: "top 78%" },
      });
      gsap.from("[data-closing] > *", {
        y: 18,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-closing]", start: "top 92%" },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const left = systems.filter((s) => s.side === "left");
  const right = systems.filter((s) => s.side === "right");

  return (
    <section ref={root} className="relative overflow-hidden bg-background py-16 sm:py-24">
      {/* header */}
      <header data-headline className="mx-auto max-w-3xl px-6 text-center">
        <h1 className="font-display text-primary">
          <SplitHeadline
            text="Oral Health"
            className="block text-[clamp(2.6rem,8vw,5.2rem)] leading-[0.95] font-light tracking-tight"
          />
          <span className="my-3 flex items-center justify-center gap-4">
            <span data-rule className="h-px w-14 bg-gold sm:w-20" />
            <span className="eyebrow text-muted-foreground">is</span>
            <span data-rule className="h-px w-14 bg-gold sm:w-20" />
          </span>
          <SplitHeadline
            text="Whole Body Health"
            className="block text-[clamp(2.6rem,8vw,5.2rem)] leading-[0.95] font-light tracking-tight"
          />
        </h1>
        <p data-lede className="mx-auto mt-6 max-w-xl text-balance text-muted-foreground">
          Your mouth is the gateway to your overall well-being. What happens in your mouth
          doesn&apos;t stay in your mouth.
        </p>
      </header>

      {/* stage */}
      <div
        data-stage
        className="mx-auto mt-12 grid max-w-6xl gap-8 px-6 sm:mt-16 lg:grid-cols-[1fr_minmax(340px,420px)_1fr] lg:items-center lg:gap-4"
      >
        <div data-col="left" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
          {left.map((item, i) => (
            <SystemCard
              key={item.id}
              item={item}
              index={i}
              isOpen={open === item.id}
              onToggle={() => setOpen(open === item.id ? null : item.id)}
            />
          ))}
        </div>

        <div className="order-first lg:order-none">
          <div data-portrait className="relative mx-auto aspect-square w-full max-w-[420px]">
            <OrbitRing />
            <div className="absolute inset-[9%] overflow-hidden rounded-full">
              <img
                data-portrait-inner
                src={portrait}
                alt="Smiling woman with healthy teeth and gums, relaxed and looking upward"
                width={1024}
                height={1280}
                className="h-[114%] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div data-col="right" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
          {right.map((item, i) => (
            <SystemCard
              key={item.id}
              item={item}
              index={i + 4}
              isOpen={open === item.id}
              onToggle={() => setOpen(open === item.id ? null : item.id)}
            />
          ))}
        </div>
      </div>

      {/* bottom band */}
      <div data-band className="relative mt-20 sm:mt-28">
        <div
          data-band-arc
          aria-hidden="true"
          className="absolute -top-10 left-1/2 h-24 w-[160%] -translate-x-1/2 rounded-t-[100%] border-t border-border bg-muted/70"
        />
        <div className="relative bg-muted/70 px-6 pb-16 pt-10">
          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow text-muted-foreground">The bigger picture</p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,4vw,2.6rem)] font-light text-primary">
              Better Oral Health. A Longer, Healthier Life.
            </h2>
          </div>

          <ul className="mx-auto mt-10 grid max-w-5xl gap-8 sm:grid-cols-3 sm:divide-x sm:divide-border">
            {outcomes.map((o) => {
              const Icon = o.icon;
              return (
                <li key={o.id} data-outcome className="group flex items-start gap-4 px-0 sm:px-6">
                  <span
                    data-icon-shell
                    className="relative grid size-12 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-500 group-hover:scale-110"
                  >
                    <span
                      data-icon-halo
                      className="absolute inset-0 rounded-full border border-gold/70"
                    />
                    <span data-icon-pop className="inline-block will-change-transform">
                      <Icon data-icon-glyph className="size-6 stroke-[1.4]" aria-hidden="true" />
                    </span>
                  </span>
                  <span>
                    <span className="eyebrow block text-primary">{o.label}</span>
                    <span className="mt-1.5 block text-[0.9rem] leading-relaxed text-muted-foreground">
                      {o.body}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          <div data-closing className="mx-auto mt-14 max-w-2xl text-center">
            <p className="font-display text-[clamp(1.15rem,3.4vw,1.6rem)] font-light text-primary">
              Healthy Mouth. Healthy Body. Happier You.
            </p>
            <span data-rule aria-hidden="true" className="mx-auto mt-5 block h-px w-16 bg-gold" />
          </div>
        </div>
      </div>
    </section>
  );
}
