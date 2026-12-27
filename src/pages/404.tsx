import * as React from "react"
import { Link, HeadFC, PageProps } from "gatsby"

const faixas = "repeating-linear-gradient(#000 0 0.07em, transparent 0.07em 0.09em)"

function Number({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex select-none items-center justify-center gap-[0.04em] font-['Fraunces',serif] text-[36vw] font-light leading-[0.8] md:text-[18rem] ${className}`}
    >
      <span>4</span>
      <span
        className="size-[0.72em] rounded-full bg-linear-to-b from-[#f2a65a] to-[#e4572e]"
        style={{ maskImage: faixas }}
      />
      <span>4</span>
    </div>
  )
}
const NotFoundPage: React.FC<PageProps> = () => {
  return (
    <main className="flex min-h-svh flex-col bg-[#f3e9d8] font-['Figtree',sans-serif] text-[#1f3a34]">
      <header className="mx-auto w-full max-w-6xl px-6 pt-8">
        <Link to="/" className="font-['Fraunces',serif] text-2xl font-semibold italic">
          Univet
          <span className="ml-3 font-['Figtree',sans-serif] text-sm font-medium not-italic">
            Universidade Monteiro Xavier
          </span>
        </Link>
      </header>

      <div className="flex flex-1 items-end pt-12">
        <div className="w-full">
          <Number />
        </div>
      </div>

      <section className="flex-1 bg-[#1f3a34] text-[#f3e9d8]">
        {/* reflexo na água */}
        <div className="h-24 overflow-hidden md:h-36">
          <Number className="-scale-y-100 text-[#f3e9d8] opacity-20 mask-[linear-gradient(transparent,#000)]" />
        </div>

        <div className="mx-auto max-w-xl px-6 pb-16 text-center">
          <h1 className="font-['Fraunces',serif] text-3xl font-light md:text-5xl">
            <span className="sr-only">Erro 404: </span>
            Página não encontrada
          </h1>
          <p className="mt-4 leading-8 text-[#f3e9d8]/80">
            O endereço pode estar errado ou a página mudou de lugar.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="rounded-full bg-[#f2a65a] px-7 py-3 font-semibold text-[#1f3a34] transition-colors hover:bg-[#f3e9d8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2a65a]"
            >
              Voltar ao início
            </Link>
            <Link
              to="/sobre/alumni"
              className="rounded-full border border-[#f3e9d8]/50 px-7 py-3 font-semibold transition-colors hover:bg-[#f3e9d8]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2a65a]"
            >
              Ver Alumni
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default NotFoundPage

export const Head: HeadFC = () => <title>Pagina não encontrada</title>


