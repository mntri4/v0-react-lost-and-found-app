import type { Metadata } from "next"
import { Inter } from 'next/font/google'
import "./globals.css"
import Link from "next/link"
import { Bell, HelpCircle, User } from 'lucide-react'
import { Button } from "@/components/ui/button"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Lost & Found Regional Tracker",
  description: "Find lost items or report what you've found in your area",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <header className="border-b">
            <div className="container mx-auto flex h-16 items-center px-4 sm:px-6">
              <Link href="/" className="font-bold text-xl flex items-center gap-2">
                <span className="sr-only sm:not-sr-only">Lost & Found</span>
              </Link>
              <nav className="ml-auto flex items-center gap-4 sm:gap-6">
                <Button variant="ghost" size="icon">
                  <Bell className="h-5 w-5" />
                  <span className="sr-only">Notifications</span>
                </Button>
                <Button variant="ghost" size="icon">
                  <HelpCircle className="h-5 w-5" />
                  <span className="sr-only">Help</span>
                </Button>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Account</span>
                </Button>
              </nav>
            </div>
          </header>
          <div className="flex-1">
            {children}
          </div>
          <footer className="border-t py-6">
            <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                © 2023 Lost & Found Regional Tracker. All rights reserved.
              </p>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <Link href="#" className="hover:underline">Terms</Link>
                <Link href="#" className="hover:underline">Privacy</Link>
                <Link href="#" className="hover:underline">Contact</Link>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
