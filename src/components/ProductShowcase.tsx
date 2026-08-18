"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PRODUCTS = [
  {
    name: "Pea Shoots",
    desc: "Sweet, crisp and tender. Tastes exactly like the pea it came from.",
    pack: "100g",
    price: "$7.25",
    image:
      "https://images.unsplash.com/photo-1633133451255-5e7b18ba768a?auto=format&fit=crop&q=80&w=800&h=1000",
    tint: "bg-[#EDF1EA]",
  },
  {
    name: "Daikon Radish",
    desc: "Peppery heat and a deep purple stem. Use less than you think.",
    pack: "50g",
    price: "$6.50",
    image:
      "https://images.unsplash.com/photo-1647613233077-c323b019968b?auto=format&fit=crop&q=80&w=800&h=1000",
    tint: "bg-[#F2ECEE]",
  },
  {
    name: "Sunflower",
    desc: "Nutty and thick-stemmed. The one people reorder.",
    pack: "100g",
    price: "$6.75",
    image:
      "https://images.unsplash.com/photo-1647613233056-fc9918256a8d?auto=format&fit=crop&q=80&w=800&h=1000",
    tint: "bg-[#F1EEE6]",
  },
];

export function ProductShowcase() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !wrap.current || !track.current) return;
    const ctx = gsap.context(() => {
      const getDistance = () => track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, wrap);

    // The pin distance is measured at mount, but the panel images and the webfont
    // land later and change the track width. Without these refreshes the pan ends
    // early or overshoots, which is the classic "half a slide showing" symptom.
    const refresh = () => ScrollTrigger.refresh();
    const images = Array.from(wrap.current.querySelectorAll("img"));
    const pending = images.filter((img) => !img.complete);
    pending.forEach((img) => {
      img.addEventListener("load", refresh);
      img.addEventListener("error", refresh);
    });
    document.fonts?.ready.then(refresh);
    window.addEventListener("resize", refresh);

    return () => {
      pending.forEach((img) => {
        img.removeEventListener("load", refresh);
        img.removeEventListener("error", refresh);
      });
      window.removeEventListener("resize", refresh);
      ctx.revert();
    };
  }, [reduce]);

  return (
    <section
      id="harvest"
      ref={wrap}
      className="relative overflow-hidden bg-background"
    >
      <div className="pointer-events-none absolute left-0 top-0 z-10 w-full px-6 pt-12 sm:px-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          The harvest
        </p>
      </div>

      {/* Reduced motion turns the pinned pan into an ordinary horizontal scroller. */}
      <div
        ref={track}
        className="flex w-[300vw] items-center motion-reduce:w-auto motion-reduce:snap-x motion-reduce:snap-mandatory motion-reduce:overflow-x-auto sm:w-[240vw] lg:w-[220vw]"
        style={{ height: "100dvh" }}
      >
        {PRODUCTS.map((product) => (
          <div
            key={product.name}
            className="flex h-full w-[100vw] flex-shrink-0 items-center justify-center p-6 motion-reduce:snap-center sm:w-[80vw] sm:p-12 lg:w-[70vw]"
          >
            <div
              className={`shape-leaf relative flex h-[80vh] w-full flex-col overflow-hidden md:flex-row ${product.tint}`}
            >
              <div className="flex h-full flex-col justify-center p-8 md:w-1/2 lg:p-16">
                <h3 className="mb-4 text-4xl font-medium tracking-tight text-balance sm:text-5xl">
                  {product.name}
                </h3>
                <p className="mb-6 text-lg text-balance text-muted">{product.desc}</p>
                <p className="mb-8 font-mono text-sm text-muted">
                  {product.price} / {product.pack}
                </p>
                <button
                  type="button"
                  className="flex w-fit items-center gap-2 border-b border-accent pb-1 text-accent transition-all hover:gap-4"
                >
                  Add to order <ArrowRight />
                </button>
              </div>
              <div className="relative h-full min-h-[240px] md:w-1/2">
                <Image
                  src={product.image}
                  alt={`${product.name} microgreens`}
                  fill
                  sizes="(min-width: 768px) 35vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
