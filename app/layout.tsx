import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Feedback Priority Auto-Router — Route customer feedback by business impact',
  description: 'Analyzes customer feedback sentiment and business context to automatically route high-impact issues to the right teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1f4ee3be-b870-4feb-a461-cb8ce435baef"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
