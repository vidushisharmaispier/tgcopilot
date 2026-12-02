import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Cloud, Download, FileArchive, Gift, Layers, MessagesSquare } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Container, Section, SectionHeader } from '@/components/ui/layout';
import { PageHero } from '@/components/site/page-hero';
import { BrowserScene } from '@/components/home/extension-section';
import { FaqList } from '@/components/site/faq-list';
import { CtaBand } from '@/components/site/cta-band';
import { FeatureGrid, SectionTitle } from '@/components/site/feature-grid';
import { ExtensionDownloadButton } from '@/components/site/extension-download-button';
import { extension, extensionFeatures } from '@/data/extension';
import { getExtensionDownloadUrl } from '@/lib/extension-download';

export const metadata: Metadata = {
  title: 'Free Chrome Extension for Telegram Marketing',
  description: 'Add Telegram channels in bulk, fetch channel links automatically, expand with similar channels, save your data automatically and track views. Free to download.',
  alternates: { canonical: '/chrome-extension' },
};

const install = [
  { title: 'Download and unzip', text: `Download ${extension.fileName} and extract it to a folder you will keep.` },
  { title: 'Open chrome://extensions', text: 'Type chrome://extensions in the Chrome address bar and press Enter.' },
  { title: 'Turn on Developer mode', text: 'Use the switch in the top-right corner of the extensions page.' },
  { title: 'Click “Load unpacked”', text: 'Select the folder you extracted. TG Copilot now appears in your extensions.' },
  { title: 'Pin it to your toolbar', text: 'Click the puzzle icon in Chrome and pin TG Copilot so it is always one click away.' },
];

const faqs = [
  { q: 'Is the extension really free?', a: 'Yes. You can download and use the extension for free. Our professional marketing services are separate and entirely optional.' },
  { q: 'Why do I need Developer mode?', a: 'The extension is downloaded directly from our website rather than from the Chrome Web Store. Chrome asks you to turn on Developer mode before it loads an extension from a file. You only need to do this once.' },
  { q: 'Where is my channel data saved?', a: 'Your channel data is saved to the cloud automatically while you work, so your lists are still there the next time you open the extension.' },
  { q: 'Which browser does it work in?', a: 'The extension is built for Google Chrome on desktop.' },
  { q: 'Do I need to hire TG Copilot to use it?', a: 'No. The extension works on its own. If you later want a team to plan and run your Telegram campaigns, you can contact us at any time.' },
];

export default function ExtensionPage() {
  const downloadUrl = getExtensionDownloadUrl();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Free Extension', href: '/chrome-extension' }]}
        kicker="Free Chrome extension"
        title="Telegram marketing, minus the busywork"
        description="Add channels in bulk, let the extension fetch their links, keep expanding with similar channels and track views. Everything saves automatically."
        actions={<>
          <ExtensionDownloadButton />
          <ButtonLink href="/services" variant="secondary" size="lg">Explore our services</ButtonLink>
        </>}
        aside={<BrowserScene autoplay />}
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-2">
          {[{ i: Gift, t: 'Free to use' }, { i: Layers, t: 'Bulk channel adding' }, { i: Cloud, t: 'Saved automatically' }].map((x) => (
            <li key={x.t} className="flex items-center gap-2"><x.i className="h-5 w-5 text-brand" aria-hidden="true" />{x.t}</li>
          ))}
        </ul>
      </PageHero>

      <section className="bg-white py-24 sm:py-28">
        <Container className="flex flex-col gap-12">
          <SectionTitle align="center" kicker="Features" title="What the extension" highlight="does for you" description="Five features that take the repetitive work out of building and tracking Telegram channel lists." />
          <FeatureGrid items={extensionFeatures} />
        </Container>
      </section>

      <Section tone="mist">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div id="download" className="flex scroll-mt-28 flex-col gap-6">
            <SectionHeader kicker="Download" title="Get the extension" />
            <div className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-tg to-brand text-white"><FileArchive className="h-7 w-7" aria-hidden="true" /></span>
                <span className="leading-tight"><span className="block font-display text-lg font-bold text-ink">{extension.name}</span><span className="text-[15px] text-muted">{extension.fileName} · for Google Chrome</span></span>
              </div>
              {downloadUrl ? (
                <ExtensionDownloadButton className="w-full" label="Download the extension" />
              ) : (
                <>
                  <span className="flex h-14 items-center justify-center gap-2 rounded-[14px] bg-line text-[17px] font-semibold text-muted" aria-disabled="true"><Download className="h-5 w-5" aria-hidden="true" />Download coming soon</span>
                  <p className="text-sm text-muted">The download will be available here shortly. <Link href="/contact?topic=extension" className="font-semibold text-brand hover:underline">Ask us to send it to you</Link></p>
                </>
              )}
              <ul className="grid gap-2 text-[15px] text-ink-2 sm:grid-cols-2">
                {['Free to use', 'No sign-up to download', 'Data saved automatically', 'Install once, use any time'].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-mint" strokeWidth={3} aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div id="install" className="flex scroll-mt-28 flex-col gap-6">
            <SectionHeader kicker="Install" title="Add it to Chrome in five steps" />
            <ol className="flex flex-col gap-3">
              {install.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-2xl bg-white p-5">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-brand font-display font-bold text-white">{i + 1}</span>
                  <span><span className="block font-bold text-ink">{s.title}</span><span className="text-[15px] text-muted">{s.text}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-line bg-gradient-to-r from-sky to-violet-soft p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-white text-violet shadow-sm"><MessagesSquare className="h-6 w-6" aria-hidden="true" /></span>
              <div>
                <p className="font-display text-xl font-bold text-ink">Want experts to run your campaigns?</p>
                <p className="text-[15px] text-muted">Alongside the free extension, our team offers Telegram Ads management, channel promotion, copywriting and reporting.</p>
              </div>
            </div>
            <ButtonLink href="/services" variant="secondary" className="group">See our services<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></ButtonLink>
          </div>
        </Container>
      </Section>

      <Section tone="white" className="pt-0 sm:pt-0 lg:pt-0">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <SectionHeader kicker="FAQ" title="About the extension" />
          <FaqList items={faqs} />
        </Container>
      </Section>
      <CtaBand title="Prefer a team to do it for you?" text="Tell us what you want to promote. We’ll reply within one working day with a plan and a clear quote." primary={{ label: 'Discuss your requirements', href: '/contact' }} secondary={{ label: 'Explore our services', href: '/services' }} />
    </>
  );
}
