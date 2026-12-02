import { SiteFooter } from '@/components/site/footer';
import { SiteHeader } from '@/components/site/header';
import { getExtensionDownloadUrl } from '@/lib/extension-download';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader downloadUrl={getExtensionDownloadUrl()} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
