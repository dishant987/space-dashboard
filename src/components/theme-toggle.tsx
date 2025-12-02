import { Moon, Sun } from "lucide-react"
import { Button } from "./ui/button"
import { useTheme } from "./theme-provider"
import { cn } from "../lib/utils"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [animate, setAnimate] = useState(false)

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    setAnimate(true)
  }

  useEffect(() => {
    if (animate) {
      const timeout = setTimeout(() => setAnimate(false), 500) // 500ms duration
      return () => clearTimeout(timeout)
    }
  }, [animate])

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className={cn(
        "relative bg-transparent transition-all duration-300"
      )}
    >
      <Sun
        className={cn(
          "h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all duration-300 ease-in-out dark:-rotate-90 dark:scale-0",
          theme === "light" && animate && "animate-bounce"
        )}
      />
      <Moon
        className={cn(
          "absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all duration-300 ease-in-out dark:rotate-0 dark:scale-100",
          theme === "dark" && animate && "animate-bounce"
        )}
      />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
