import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import { GameStoreProvider } from '@/lib/store'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CS2 Case Opening Simulator',
  description: 'Dark, cinematic case opening experience',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[radial-gradient(1000px_600px_at_50%_-10%,rgba(20,184,255,0.1),transparent)]`}>        
        <GameStoreProvider>
          <div className="min-h-screen">
            <header className="sticky top-0 z-40 border-b border-white/5 bg-black/30 backdrop-blur-xl">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-semibold tracking-wide">
                  <span className="text-white">CS2</span>
                  <span className="text-accent-500">CaseSim</span>
                </Link>
                <nav className="flex items-center gap-3">
                  <Link href="/" className="rounded-xl px-3 py-2 text-sm text-white/80 hover:text-white transition">Open</Link>
                  <Link href="/inventory" className="rounded-xl px-3 py-2 text-sm text-white/80 hover:text-white transition">Inventory</Link>
                </nav>
              </div>
            </header>
            <main className="mx-auto max-w-7xl px-6 py-8">
              {children}
            </main>
          </div>
        </GameStoreProvider>
      </body>
    </html>
  )
}
