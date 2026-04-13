"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { ThemeProvider } from "@/context/theme-context"

export default function UserLayout({ children }) {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Sidebar type="user" />
        <div className="lg:pl-64">
          {children}
        </div>
      </div>
    </ThemeProvider>
  )
}
