import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Section 174 Tax Tracker — Software Dev Expense Compliance',
  description: 'Automated categorization and tracking of software development costs for Section 174 tax deduction compliance. Built for software companies, freelancers, and accounting firms.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="df57a395-50fd-4e4f-998a-e7f551ba88c3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
