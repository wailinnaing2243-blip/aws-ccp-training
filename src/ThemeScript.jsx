// Apply saved preferences before the client-only pages render.
export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: `
    try {
      const theme = localStorage.getItem("cloudstudy-theme");
      if (theme === "light" || theme === "dark") {
        document.documentElement.style.colorScheme = theme;
      }
    } catch {}
  ` }} />;
}
