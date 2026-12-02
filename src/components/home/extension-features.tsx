import Link from 'next/link';
import { ArrowRight, Check, Gift, Puzzle } from 'lucide-react';
import { Container } from '@/components/ui/layout';
import { InView, Reveal } from '@/components/motion/reveal';
import { Tilt } from '@/components/motion/tilt';
import { ExtensionPanel } from '@/components/illustrations/extension-ui';
import { ExtensionDownloadButton } from '@/components/site/extension-download-button';
import { extensionBenefits, extensionFeatures } from '@/data/extension';

/** Homepage section 3: what the free extension does. The main product, so it gets the most visual weight. */
export function ExtensionFeatures() {
  const [lead, ...rest] = extensionFeatures;
  return (
    <section id="extension" className="relative overflow-hidden bg-[linear-gradient(180deg,#eef7fd_0%,#f6f3ff_100%)] py-24 sm:py-28 lg:py-32">
      <div className="aurora pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="-left-32 top-10 h-[420px] w-[420px] bg-tg/25" />
        <span className="right-0 top-1/2 h-[380px] w-[380px] bg-violet/20" />
        <span className="bottom-0 left-1/2 h-[300px] w-[300px] bg-cyan/20" />
      </div>
      <Container className="relative flex flex-col gap-14">
        <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-4 text-center">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-brand shadow-sm"><Puzzle className="h-4 w-4" aria-hidden="true" />Free Chrome extension</p>
          <h2 className="text-[34px] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[46px] lg:text-[54px]">Build and grow your Telegram channel lists <span className="text-gradient">in a fraction of the time</span></h2>
          <p className="text-lg text-muted">Finding channels, copying links and keeping track of views eats hours of every campaign. The TG Copilot extension does that repetitive work inside Chrome, so you can spend your time on the marketing itself.</p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          {/* lead feature with the live interface preview */}
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col gap-8 overflow-hidden rounded-[32px] bg-gradient-to-br from-brand via-[#2f6fe0] to-violet p-8 text-white shadow-[0_40px_80px_-40px_rgb(22_115_196/0.8)] sm:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" aria-hidden="true" />
              <div className="relative flex max-w-[420px] flex-col gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20"><lead.icon className="h-6 w-6" aria-hidden="true" /></span>
                <h3 className="text-[26px] font-bold leading-tight">{lead.title}</h3>
                <p className="text-white/85">{lead.text} Links are fetched and saved for each one automatically.</p>
              </div>
              <InView className="relative mt-auto flex justify-center">
                <Tilt className="rounded-2xl">
                  <ExtensionPanel autoplay={false} compact className="w-[290px] sm:w-[320px]" />
                </Tilt>
              </InView>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {rest.map((f, i) => (
              <Reveal key={f.title} delay={0.08 * (i + 1)} className="h-full">
                <article className="flex h-full flex-col gap-3 rounded-[28px] border border-white bg-white/80 p-6 shadow-[var(--shadow-card)] backdrop-blur transition-shadow hover:shadow-[var(--shadow-float)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-tg to-brand text-white shadow-[0_14px_30px_-14px_rgb(22_115_196/0.8)]"><f.icon className="h-6 w-6" aria-hidden="true" /></span>
                  <h3 className="text-[19px] font-bold">{f.title}</h3>
                  <p className="text-[15px] text-muted">{f.text}</p>
                  <p className="mt-auto flex items-center gap-1.5 pt-1 text-sm font-semibold text-success"><Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />{f.benefit}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* who it is for + why try it */}
        <Reveal className="grid items-center gap-8 rounded-[32px] border border-white bg-white/85 p-7 shadow-[var(--shadow-card)] backdrop-blur sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-4">
            <h3 className="text-[26px] font-bold leading-tight sm:text-[30px]">Made for Telegram marketers</h3>
            <p className="text-muted">Whether you buy ads in channels, run Telegram Ads or manage campaigns for clients, the extension takes care of the slow parts: collecting channels, expanding into similar ones and keeping your data and views reports in one place.</p>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {extensionBenefits.map((b) => (
                <li key={b} className="flex items-center gap-2 text-[15px] font-medium text-ink-2"><Check className="h-4 w-4 flex-none text-mint" strokeWidth={3} aria-hidden="true" />{b}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-4 rounded-[24px] bg-mist p-6 lg:items-stretch">
            <p className="flex items-center gap-2 font-display text-lg font-bold text-ink"><Gift className="h-5 w-5 text-brand" aria-hidden="true" />Free, with nothing to sign up for</p>
            <p className="text-[15px] text-muted">Download it, add it to Chrome and start adding channels in a couple of minutes.</p>
            <ExtensionDownloadButton className="w-full sm:w-auto lg:w-full" />
            <Link href="/chrome-extension" className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">See how to install<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
