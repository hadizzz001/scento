// /brand-profile: the Profile link of the menu (and the old /file.pdf, see netlify.toml).
// The PDFs are on Cloudinary, like the shop's images, so they do not use Netlify bandwidth.
// The January 2027 profile shows the new prices, so it opens from the day they start.
// A new profile: upload it to Cloudinary under a new name and put its address in NOW.
import { NextResponse } from 'next/server';
import { NEW_YEAR_2027, now } from '../lib/money';

export const dynamic = 'force-dynamic';

const PDFS = 'https://res.cloudinary.com/dciku5di2/image/upload/';
const BEFORE = PDFS + 'v1798016509/scento-ditalia-brand-profile.pdf'; // December 2026
const NOW = PDFS + 'scento-ditalia-brand-profile-january-2027.pdf';

// Not uploaded yet, or Cloudinary does not answer: the old profile opens, never an error page.
const isOnline = (url) => fetch(url, { method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(3000) }).then((r) => r.ok, () => false);

export async function GET() {
  const ready = now() >= NEW_YEAR_2027 && (await isOnline(NOW));
  return NextResponse.redirect(ready ? NOW : BEFORE);
}
