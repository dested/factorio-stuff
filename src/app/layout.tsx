import { Outlet } from 'react-router-dom'

const NAV = [
  { href: '#mods', label: 'Mods' },
  { href: '#maps', label: 'Maps' },
  { href: '#rig', label: 'Rig' },
  { href: '#scrap', label: 'Scrap' },
]

/** Original geometry — a belt chevron boxed like a schematic symbol. */
function Mark() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M6 5.5 L11.5 10 L6 14.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
      <path d="M13.5 5.5 L13.5 14.5" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}

export function Layout() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <header className="border-line bg-base/85 sticky top-0 z-50 border-b backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8">
          <a href="#top" className="text-signal flex items-center gap-2.5">
            <Mark />
            <span className="font-mono text-sm font-semibold tracking-[0.2em] uppercase">
              Factorio
            </span>
            <span className="text-muted hidden font-mono text-xs tracking-wider sm:inline">
              / dested
            </span>
          </a>
          <nav className="flex items-center gap-1">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted hover:text-ink hover:bg-panel-2 px-1.5 py-1.5 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors sm:px-3 sm:text-xs sm:tracking-[0.12em]">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-line mt-24 border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <p className="label">Sal Aiello</p>
            <p className="text-muted mt-2 max-w-md text-sm leading-relaxed">
              Maps rendered with the mapshot mod and served from the dested.com CDN, where they have
              lived for years. Mods are Lua, and every one of them is on GitHub.
            </p>
          </div>
          <div className="flex gap-5 font-mono text-xs tracking-[0.12em] uppercase">
            <a href="https://dested.com" className="text-muted hover:text-signal transition-colors">
              dested.com
            </a>
            <a
              href="https://github.com/dested"
              className="text-muted hover:text-signal transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
