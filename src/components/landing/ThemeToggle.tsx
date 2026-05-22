"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="border-white/15 bg-white/[0.04] text-white hover:bg-white/10 hover:text-white"
      onClick={() => setDark((value) => !value)}
      aria-label={dark ? "Включить светлую тему" : "Включить тёмную тему"}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  )
}
