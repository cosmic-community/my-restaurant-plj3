import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { default: 'My Restaurant', template: '%s | My Restaurant' },
  description: 'Menu, locations, guest reviews and reservations for My Restaurant.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG ?? ''

  return (
    <html lang="en">
      <head>
        <link rel="agent" href="https://my-restaurant-plj3.cosmic.site/agent.txt" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🥩</text></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet" />
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6b2b1e59b0e276571ba27e50"></script>
      </head>
      <body className="flex min-h-screen flex-col bg-stone-950 font-sans text-stone-100 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}