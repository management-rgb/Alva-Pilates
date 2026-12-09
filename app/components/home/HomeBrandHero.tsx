"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../sections/Reveal";
import { HalloweenSpider } from "../HalloweenEffects";
import HolidayHeroWallpaper from "../holiday/HolidayHeroWallpaper"; // HOLIDAY
import HolidayAccent, { HolidayCardBow } from "../holiday/HolidayHeroAccent"; // HOLIDAY
import { useParallax } from "../../hooks/useParallax";
import { studioImagery } from "../../lib/studioImagery";
import { summerResetOfferCards } from "../../lib/summerResetCopy";

export default function HomeBrandHero() {
  const { ref, offset } = useParallax<HTMLDivElement>({ strength: 60 });
  const unlimited = summerResetOfferCards.unlimitedIntro;

  return (
    <section
      data-hides-book-bar
      className="relative flex min-h-[min(100svh,1080px)] w-full flex-col justify-end overflow-hidden bg-[var(--dark)] pb-16 pt-28 sm:pb-20 sm:pt-32 lg:justify-center lg:pb-24 lg:pt-32">
      <div
        ref={ref}
        className="absolute inset-0 -top-[8%] -bottom-[8%] will-change-transform"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
      >
        <Image
          src={studioImagery.heroPrimary}
          alt="Alva Pilates reformer studio"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="img-desaturate object-cover object-[center_40%]"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.35)_0%,rgba(17,17,17,0.12)_30%,rgba(17,17,17,0.2)_55%,rgba(17,17,17,0.55)_80%,rgba(17,17,17,0.88)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,17,17,0.8)_0%,rgba(17,17,17,0.62)_20%,rgba(17,17,17,0.34)_42%,rgba(17,17,17,0.12)_65%,transparent_85%)]" />

      <HolidayHeroWallpaper /> {/* HOLIDAY */}
      <div className="relative z-10 mx-auto grid w-full max-w-[112rem] items-end gap-y-10 px-5 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:px-10">
        <div className="max-w-3xl lg:col-span-7 xl:col-span-6">
          <HolidayAccent /> {/* HOLIDAY */}
          <Reveal>
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-paper/70">
              Movement, elevated.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[0.98] tracking-[-0.02em] text-balance text-paper">
              Reformer Pilates in Valencia, Santa Clarita
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-8 max-w-lg text-base leading-[1.75] text-paper/75 sm:text-lg">
              A small-group reformer studio and welcoming community, built
              around strength, precision, and lasting confidence, for
              beginners through advanced.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            {/* Sole hero-body action. The primary new-client CTA lives in the
                intro card, and Book a Class stays in the global header. */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Link
                href="/classes"
                className="group inline-flex min-h-[3rem] items-center gap-2 self-start text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-paper/85 transition-colors duration-300 hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-paper/70"
              >
                <span className="border-b border-paper/30 pb-1 transition-colors duration-300 group-hover:border-paper/80">
                  Explore Classes
                </span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:justify-self-end">
          <Reveal delay={0.24}>
            <div className="relative w-full max-w-md rounded-[8px] border border-[rgba(214,191,152,0.55)] bg-[rgba(251,244,234,0.97)] p-7 shadow-[0_18px_48px_-30px_rgba(42,19,23,0.55)] before:pointer-events-none before:absolute before:inset-[5px] before:rounded-[5px] before:border before:border-[rgba(214,191,152,0.5)] before:content-[''] backdrop-blur-[2px] sm:p-9">
              <HolidayCardBow /> {/* HOLIDAY */}
              <HalloweenSpider />
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-[var(--bf-wine)]">
                New clients
              </p>
              <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-[#6d6c68]">
                Try every class before you commit.
              </p>

              <div className="mt-8 border-t border-[rgba(74,31,42,0.16)] pt-8 sm:mt-9 sm:pt-9">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-[#6d6c68]">
                  15 Days Unlimited
                </p>
                <p className="mt-3 font-heading text-[4.25rem] font-semibold leading-[0.82] tracking-[-0.045em] text-[var(--bf-wine)] sm:text-[4.75rem]">
                  {unlimited.price}
                </p>
                <p className="mt-4 text-[0.8125rem] leading-[1.7] text-[#6d6c68]">
                  One class per day
                  <br />
                  15 consecutive days
                </p>
              </div>

              <Link
                href="/pricing#get-started"
                className="group mt-9 inline-flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--bf-wine)] px-8 text-[0.8125rem] font-medium tracking-[0.02em] text-paper transition-[background-color] duration-300 ease-out hover:bg-[var(--bf-deep)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bf-wine)] focus-visible:ring-offset-2"
              >
                Start Your Intro
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
