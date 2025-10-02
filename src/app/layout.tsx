import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Tidio Clone - AI-Powered Customer Service',
  description:
    'Welcome to the new standard in customer service. Push your resolution rates to new heights with AI-powered customer support.',
  openGraph: {
    title: 'Tidio Clone - AI-Powered Customer Service',
    description:
      'Welcome to the new standard in customer service. Push your resolution rates to new heights with AI-powered customer support.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
