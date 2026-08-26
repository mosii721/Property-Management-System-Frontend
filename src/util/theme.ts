// src/utils/theme.ts
export const toggleTheme = () => {
  const root = document.documentElement
  const isDark = root.classList.contains("dark")
  if (isDark) {
    root.classList.remove("dark")
    localStorage.setItem("theme", "light")
  } else {
    root.classList.add("dark")
    localStorage.setItem("theme", "dark")
  }
}

export const initTheme = () => {
  const theme = localStorage.getItem("theme") || "light"
  if (theme === "dark") {
    document.documentElement.classList.add("dark")
  } else {
    document.documentElement.classList.remove("dark")
  }
}
