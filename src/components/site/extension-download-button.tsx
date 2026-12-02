import Link from 'next/link';
import { Download } from 'lucide-react';
import { buttonClass } from '@/components/ui/button';
import { extension } from '@/data/extension';
import { getExtensionDownloadUrl } from '@/lib/extension-download';

type Props = { variant?: 'primary' | 'white' | 'secondary'; size?: 'sm' | 'md' | 'lg'; className?: string; label?: string };

/**
 * "Get Free Extension" button. Downloads the extension file directly when it is available
 * (public/downloads/tgcopilot-extension.zip or NEXT_PUBLIC_EXTENSION_DOWNLOAD_URL);
 * otherwise it opens the download section on /chrome-extension, which says the file is coming soon.
 */
export function ExtensionDownloadButton({ variant = 'primary', size = 'lg', className, label = extension.ctaLabel }: Props) {
  const url = getExtensionDownloadUrl();
  const content = <><Download className="h-5 w-5" aria-hidden="true" />{label}</>;
  if (url) {
    const external = /^https?:\/\//.test(url);
    return (
      <a href={url} className={buttonClass(variant, size, className)} data-integration="extension-download" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : { download: extension.fileName })}>
        {content}
      </a>
    );
  }
  return (
    <Link href={extension.ctaHref} className={buttonClass(variant, size, className)} data-integration="extension-download-pending">
      {content}
    </Link>
  );
}
