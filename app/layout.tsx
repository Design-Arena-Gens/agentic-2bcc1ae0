import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '3D हीरो दोस्त - तीन दोस्तों की कहानी',
  description: 'मोटू हाथी, बबलू भालू और टॉमी कुत्ता - तीन सच्चे दोस्त',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}
