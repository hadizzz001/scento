import type { Metadata } from 'next'
import SiteShell from './SiteShell'

// Title, description and sharing preview of every page. A page replaces them by
// exporting its own `metadata` from a layout file (see app/shop/layout.jsx).
// Keep them out of the <head> in SiteShell.tsx: there they would appear twice.
export const metadata: Metadata = {
  title: 'SCENTO D’ITALIA',
  description: "At SCENTO D’ITALIA, we're reshaping the way businesses connect.",
  robots: 'max-image-preview:large',
  // og:title and og:description follow the page's title and description
  openGraph: {
    type: 'website',
    images: 'https://res.cloudinary.com/dciku5di2/image/upload/v1753718560/94b6bc93-0c59-4c46-adc0-520d3918adae_zsrbvx.jpg',
  },
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
