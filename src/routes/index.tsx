import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

const palette = [
  { name: 'Background', hex: '#ffffff', color: 'bg-background', dark: false },
  { name: 'Surface', hex: '#ffffff', color: 'bg-surface', dark: false },
  { name: 'Text', hex: '#111111', color: 'bg-text', dark: true },
  { name: 'Primary', hex: '#0a0a0a', color: 'bg-primary', dark: true },
  { name: 'Accent', hex: '#d4d4d4', color: 'bg-accent', dark: false },
]

function Home() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20">
      <header className="flex min-h-24 items-center justify-between gap-4 border-b border-accent sm:min-h-28">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold tracking-[-0.06em]" aria-label="White theme home">
          <span className="flex size-7 items-center justify-center bg-text" aria-hidden="true"><span className="size-3 border border-surface" /></span>
          white.
        </Link>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] sm:text-xs">Theme preview</span>
      </header>

      <main>
        <section className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16 lg:py-28" aria-labelledby="intro-heading">
          <div className="min-w-0">
            <p className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em]"><span className="h-px w-8 bg-accent" aria-hidden="true" /> A study in simplicity</p>
            <h1 id="intro-heading" className="font-heading text-[clamp(3.3rem,7.8vw,7.5rem)] leading-[1.02] font-medium tracking-[-0.075em]">All white.<br />All clarity.</h1>
            <p className="mt-8 max-w-sm text-sm leading-7 text-primary sm:text-base">A clean all-white theme. Thoughtful typography. Space for what matters.</p>
            <Link to="/" hash="palette" className="mt-9 inline-flex min-h-12 items-center justify-center gap-8 bg-primary px-6 text-sm font-medium text-surface transition-colors hover:bg-text focus-visible:outline-offset-4">Explore the palette <span aria-hidden="true">↘</span></Link>
          </div>

          <div className="relative isolate aspect-square w-full max-w-[400px] justify-self-center border border-accent bg-surface p-8 sm:p-10 lg:justify-self-end" role="img" aria-label="Geometric composition of black, light grey and white circles">
            <div className="absolute inset-x-8 top-8 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.15em] sm:inset-x-10 sm:top-10" aria-hidden="true"><span>Form & balance</span><span>01 / 05</span></div>
            <div className="absolute top-[24%] left-[19%] size-[53%] rounded-full bg-text" />
            <div className="absolute top-[40%] left-[39%] size-[43%] rounded-full bg-accent mix-blend-multiply" />
            <div className="absolute top-[33%] left-[30%] size-[42%] rounded-full border border-surface/70" />
            <span className="absolute right-8 bottom-8 left-8 border-t border-accent pt-3 text-[9px] uppercase tracking-[0.15em] sm:right-10 sm:bottom-10 sm:left-10" aria-hidden="true">Nothing extra. Everything intentional.</span>
          </div>
        </section>

        <section id="palette" className="border-t border-accent py-10 sm:py-14" aria-labelledby="palette-heading">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="palette-heading" className="text-lg font-medium tracking-[-0.04em]">The colour palette</h2>
            <span className="text-[10px] uppercase tracking-[0.14em]">White base. Soft grey detail.</span>
          </div>
          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-5">
            {palette.map((tone, index) => (
              <article key={tone.name} className="min-w-0">
                <div className={`flex aspect-[2/1] items-end justify-between border border-accent p-4 md:aspect-[1.35/1] ${tone.color} ${tone.dark ? 'text-surface' : 'text-text'}`}>
                  <span className="text-[10px] font-medium">0{index + 1}</span>
                  <span className={`size-2 rounded-full ${tone.dark ? 'bg-surface' : 'bg-text'}`} aria-hidden="true" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 py-3 text-[11px]"><h3 className="font-medium">{tone.name}</h3><span className="font-mono text-primary">{tone.hex}</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-14 grid border border-accent sm:mb-20 md:grid-cols-2" aria-label="Typography and design direction">
          <div className="flex min-w-0 flex-wrap items-end justify-between gap-6 bg-surface p-7 sm:p-9">
            <div><p className="text-[10px] font-medium uppercase tracking-[0.16em]">The typography</p><h2 className="mt-5 text-5xl font-medium tracking-[-0.06em]">Inter<span className="text-accent">.</span></h2><p className="mt-3 text-xs text-primary">Clear, balanced, quietly confident.</p></div>
            <span className="text-5xl tracking-[-0.07em] text-accent" aria-hidden="true">Aa</span>
          </div>
          <div className="flex min-w-0 flex-col justify-between gap-7 bg-primary p-7 text-surface sm:p-9">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em]">The approach</p>
            <p className="max-w-sm text-2xl leading-tight font-normal tracking-[-0.04em] sm:text-3xl">Good design doesn’t need<br className="hidden sm:block" /> to raise its voice.</p>
            <p className="text-[11px] text-surface">Pure white. Sharp edges. A little breathing room.</p>
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-accent py-7 text-[10px] uppercase tracking-[0.14em]"><span>White — clean & minimal</span><span>Designed with intention</span></footer>
    </div>
  )
}
