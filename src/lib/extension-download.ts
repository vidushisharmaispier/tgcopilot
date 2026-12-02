import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { extension } from '@/data/extension';

/**
 * Resolves the direct download URL for the extension file.
 * 1. NEXT_PUBLIC_EXTENSION_DOWNLOAD_URL if set (e.g. a CDN or Chrome Web Store link)
 * 2. /downloads/tgcopilot-extension.zip if that file exists in apps/web/public/downloads/
 * 3. null: the site shows "download coming soon" instead of a broken link
 */
export function getExtensionDownloadUrl(): string | null {
  const env = process.env.NEXT_PUBLIC_EXTENSION_DOWNLOAD_URL?.trim();
  if (env) return env;
  const file = path.join(process.cwd(), 'public', 'downloads', extension.fileName);
  return fs.existsSync(file) ? `/downloads/${extension.fileName}` : null;
}
