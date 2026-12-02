import Link from 'next/link';
import { ArrowRight, Check, Download, Puzzle } from 'lucide-react';
import { GiftBurst } from '@/components/illustrations/gift-burst';
import { ButtonLink } from '@/components/ui/button';
import { Container, HeaderSpacer } from '@/components/ui/layout';
import { extension } from '@/data/extension';
import { HeroVisual } from './hero-visual';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="aurora pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <span className="-right-32 -top-40 h-[620px] w-[620px] bg-tg/40" />
        <span className="right-1/3 top-1/3 h-[420px] w-[420px] bg-violet/25" />
        <span className="-left-40 bottom-0 h-[460px] w-[460px] bg-cyan/25" />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b" aria-hidden="true" />
      <HeaderSpacer />

      <Container className="grid items-center gap-8 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:pb-24">
        <div className="anim-fade flex flex-col gap-7">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white/80 py-1 pl-1 pr-3.5 text-sm font-medium text-ink-2 shadow-sm backdrop-blur">
            <span className="relative inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand to-violet py-0.5 pl-2 pr-2.5 text-xs font-bold text-white"><GiftBurst />Free</span>
            Chrome extension for Telegram marketing
          </p>

          <h1 className="text-[42px] font-bold leading-[0.98] tracking-[-0.045em] sm:text-[60px] lg:text-[68px]">
            The free Chrome extension for <span className="text-gradient">Telegram marketing</span>
          </h1>

          <p className="max-w-[34em] text-lg text-muted sm:text-xl">
            Add Telegram channels in bulk, fetch their links automatically, expand your list with similar channels and track views. Your work is saved for you, and it costs nothing.
          </p>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href={extension.ctaHref} size="lg" className="group"><Download className="h-5 w-5" aria-hidden="true" />{extension.ctaLabel}</ButtonLink>
            <ButtonLink href="#services" variant="secondary" size="lg" className="group">Explore our services<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></ButtonLink>
          </div>

          <dl className="mt-1 grid max-w-[560px] grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white/70 backdrop-blur">
            <div className="px-4 py-3.5"><dt className="text-xs text-muted">Price</dt><dd className="font-display text-base font-bold text-ink sm:text-2xl">Free</dd></div>
            <div className="px-4 py-3.5"><dt className="text-xs text-muted">Works in</dt><dd className="flex items-center gap-1.5 font-display text-base font-bold text-ink sm:text-2xl"><Puzzle className="h-5 w-5 text-brand" aria-hidden="true" />Chrome</dd></div>
            <div className="px-4 py-3.5"><dt className="text-xs text-muted">Your data</dt><dd className="font-display text-base font-bold text-ink sm:text-2xl">Auto-saved</dd></div>
          </dl>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-2">
            {['Bulk channel adding', 'Similar-channel expansion', 'Views reporting'].map((p) => (
              <li key={p} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-mint" strokeWidth={3} aria-hidden="true" />{p}</li>
            ))}
          </ul>
          <p className="text-sm text-muted">Need a team to run your campaigns? <Link href="#services" className="font-semibold text-brand hover:underline">See our Telegram marketing services</Link></p>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
