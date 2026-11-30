import { useEffect, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

type ThemeId = 'navy' | 'ivory' | 'mono'

const THEMES: Record<
  ThemeId,
  {
    label: string
    tagline: string
    headlineA: string
    headlineB: string
    palette: { name: string; hex: string; swatch: string; dark: boolean }[]
  }
> = {
  navy: {
    label: 'Midnight Navy + Gold',
    tagline: 'Deep navy. Champagne gold.',
    headlineA: 'Deep navy.',
    headlineB: 'Champagne gold.',
    palette: [
      { name: 'Background', hex: '#050f1f', swatch: '#050f1f', dark: true },
      { name: 'Surface', hex: '#0a1c38', swatch: '#0a1c38', dark: true },
      { name: 'Text', hex: '#f8f5ef', swatch: '#f8f5ef', dark: false },
      { name: 'Primary', hex: '#d4a843', swatch: '#d4a843', dark: false },
      { name: 'Accent', hex: '#243a5e', swatch: '#243a5e', dark: true },
    ],
  },
  ivory: {
    label: 'Ivory + Gold',
    tagline: 'Warm ivory. Brass detail.',
    headlineA: 'Warm ivory.',
    headlineB: 'Quiet brass.',
    palette: [
      { name: 'Background', hex: '#f8f5ef', swatch: '#f8f5ef', dark: false },
      { name: 'Surface', hex: '#ffffff', swatch: '#ffffff', dark: false },
      { name: 'Text', hex: '#0a1c38', swatch: '#0a1c38', dark: true },
      { name: 'Primary', hex: '#a67c1a', swatch: '#a67c1a', dark: true },
      { name: 'Accent', hex: '#e2d9c6', swatch: '#e2d9c6', dark: false },
    ],
  },
  mono: {
    label: 'Mono White',
    tagline: 'All white. All clarity.',
    headlineA: 'All white.',
    headlineB: 'All clarity.',
    palette: [
      { name: 'Background', hex: '#ffffff', swatch: '#ffffff', dark: false },
      { name: 'Surface', hex: '#ffffff', swatch: '#ffffff', dark: false },
      { name: 'Text', hex: '#111111', swatch: '#111111', dark: true },
      { name: 'Primary', hex: '#0a0a0a', swatch: '#0a0a0a', dark: true },
      { name: 'Accent', hex: '#d4d4d4', swatch: '#d4d4d4', dark: false },
    ],
  },
}

const ORDER: ThemeId[] = ['navy', 'ivory', 'mono']

function Home() {
  const [theme, setTheme] = useState<ThemeId>('navy')

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('site-theme') as ThemeId | null
      if (saved && THEMES[saved]) setTheme(saved)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem('site-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  const active = THEMES[theme]

  return (
    <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20">
      <header className="flex min-h-24 flex-wrap items-center justify-between gap-4 border-b border-accent sm:min-h-28">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold tracking-[-0.04em]" aria-label="CA Niamul Khan theme home">
          <span className="flex size-8 items-center justify-center bg-primary font-heading text-lg font-bold text-background" aria-hidden="true">
            N
          </span>
          <span>
            Niamul Khan
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] opacity-70">Chartered Accountant</span>
          </span>
        </Link>
        <div className="flex items-center gap-2" role="group" aria-label="Website theme">
          <span className="mr-1 hidden text-[10px] font-medium uppercase tracking-[0.18em] opacity-70 sm:inline">Theme</span>
          {ORDER.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTheme(id)}
              aria-pressed={theme === id}
              className={`min-h-9 rounded-full border px-4 text-xs font-semibold transition-colors ${
                theme === id ? 'border-primary bg-primary text-background' : 'border-accent bg-surface hover:border-primary'
              }`}
            >
              {THEMES[id].label}
            </button>
          ))}
        </div>
      </header>

      <main>
        <section
          className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16 lg:py-28"
          aria-labelledby="intro-heading"
        >
          <div className="min-w-0">
            <p className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-primary" aria-hidden="true" /> {active.tagline}
            </p>
            <h1
              id="intro-heading"
              className="font-heading text-[clamp(3.3rem,7.8vw,7.5rem)] leading-[1.02] font-medium tracking-[-0.03em]"
            >
              {active.headlineA}
              <br />
              <em className="text-primary">{active.headlineB}</em>
            </h1>
            <p className="mt-8 max-w-sm text-sm leading-7 opacity-80 sm:text-base">
              A premium finance theme. Deep navy surfaces, warm ivory text, and a single champagne-gold accent for
              actions that matter.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/"
                hash="palette"
                className="inline-flex min-h-12 items-center justify-center gap-8 bg-primary px-6 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-offset-4"
              >
                Explore the palette <span aria-hidden="true">↘</span>
              </Link>
              <Link
                to="/"
                hash="themes"
                className="inline-flex min-h-12 items-center justify-center border border-accent bg-surface px-6 text-sm font-semibold transition-colors hover:border-primary"
              >
                Compare themes
              </Link>
            </div>
          </div>

          <div
            className="relative isolate aspect-square w-full max-w-[400px] justify-self-center border border-accent bg-surface p-8 sm:p-10 lg:justify-self-end"
            role="img"
            aria-label="Geometric composition of navy, gold and ivory circles"
          >
            <div
              className="absolute inset-x-8 top-8 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.15em] opacity-70 sm:inset-x-10 sm:top-10"
              aria-hidden="true"
            >
              <span>Form &amp; balance</span>
              <span>{active.label}</span>
            </div>
            <div className="absolute top-[24%] left-[19%] size-[53%] rounded-full bg-text" />
            <div className="absolute top-[40%] left-[39%] size-[43%] rounded-full bg-primary opacity-90" />
            <div className="absolute top-[33%] left-[30%] size-[42%] rounded-full border border-background/40" />
            <span
              className="absolute right-8 bottom-8 left-8 border-t border-accent pt-3 text-[9px] uppercase tracking-[0.15em] opacity-70 sm:right-10 sm:bottom-10 sm:left-10"
              aria-hidden="true"
            >
              Nothing extra. Everything intentional.
            </span>
          </div>
        </section>

        <section id="palette" className="border-t border-accent py-10 sm:py-14" aria-labelledby="palette-heading">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="palette-heading" className="font-heading text-3xl font-medium tracking-[-0.02em]">
              The colour palette — {active.label}
            </h2>
            <span className="text-[10px] uppercase tracking-[0.14em] opacity-70">Navy base. Gold detail.</span>
          </div>
          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-5">
            {active.palette.map((tone, index) => (
              <article key={tone.name} className="min-w-0">
                <div
                  className="flex aspect-[2/1] items-end justify-between border border-accent p-4 md:aspect-[1.35/1]"
                  style={{ backgroundColor: tone.swatch, color: tone.dark ? '#f8f5ef' : '#0a1c38' }}
                >
                  <span className="text-[10px] font-medium">0{index + 1}</span>
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: tone.dark ? '#f8f5ef' : '#0a1c38' }}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 py-3 text-[11px]">
                  <h3 className="font-medium">{tone.name}</h3>
                  <span className="font-mono opacity-80">{tone.hex}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="themes" className="border-t border-accent py-10 sm:py-14" aria-labelledby="themes-heading">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="themes-heading" className="font-heading text-3xl font-medium tracking-[-0.02em]">
              Three themes, one system
            </h2>
            <span className="text-[10px] uppercase tracking-[0.14em] opacity-70">Pick one — the whole page follows</span>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {ORDER.map((id) => {
              const t = THEMES[id]
              const selected = theme === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTheme(id)}
                  aria-pressed={selected}
                  className={`border p-5 text-left transition-colors ${
                    selected ? 'border-primary bg-surface' : 'border-accent bg-surface hover:border-primary'
                  }`}
                >
                  <span className="flex gap-1.5" aria-hidden="true">
                    {t.palette.map((p) => (
                      <span key={p.name} className="h-8 flex-1 border border-accent" style={{ backgroundColor: p.swatch }} />
                    ))}
                  </span>
                  <span className="mt-4 block font-semibold">{t.label}</span>
                  <span className="mt-1 block text-xs opacity-70">{t.tagline}</span>
                  <span className={`mt-4 inline-block text-xs font-semibold ${selected ? 'text-primary' : 'opacity-70'}`}>
                    {selected ? '● Active' : '○ Switch to this theme'}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <section className="mb-14 grid border border-accent sm:mb-20 md:grid-cols-2" aria-label="Typography and design direction">
          <div className="flex min-w-0 flex-wrap items-end justify-between gap-6 bg-surface p-7 sm:p-9">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-primary">The typography</p>
              <h2 className="mt-5 font-heading text-5xl font-medium tracking-[-0.02em]">
                Cormorant<span className="text-primary">.</span>
              </h2>
              <p className="mt-3 text-xs opacity-70">Editorial serif for headlines, Jakarta Sans for body.</p>
            </div>
            <span className="font-heading text-5xl text-primary" aria-hidden="true">
              Aa
            </span>
          </div>
          <div className="flex min-w-0 flex-col justify-between gap-7 bg-primary p-7 text-background sm:p-9">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em]">The approach</p>
            <p className="max-w-sm font-heading text-2xl leading-tight font-medium tracking-[-0.02em] sm:text-3xl">
              Trust, built in navy
              <br className="hidden sm:block" /> finished in gold.
            </p>
            <p className="text-[11px] font-semibold">Deep navy. Warm ivory. One confident accent.</p>
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-accent py-7 text-[10px] uppercase tracking-[0.14em] opacity-70">
        <span>Niamul Khan — Chartered Accountant</span>
        <span>{active.label}</span>
      </footer>
    </div>
  )
}
