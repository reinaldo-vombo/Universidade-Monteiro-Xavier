import React, { useState } from "react"
import type { HeadFC } from "gatsby"
import { SEO } from "@/components/seo/seo"

const juncos = [380, 398, 415, 437, 452, 1010, 1028, 1049, 1064, 80, 104, 1330, 1356]
const arvores = [
   [110, 205, 34], [165, 220, 24], [430, 215, 28], [475, 230, 18],
   [1120, 190, 38], [1185, 212, 26], [1290, 200, 30],
]

function Paisagem() {
   return (
      <svg
         viewBox="0 0 1440 420"
         preserveAspectRatio="xMidYMax slice"
         className="block h-60 w-full md:h-88"
         aria-hidden="true"
      >
         {/* colinas */}
         <path d="M0 230C220 130 390 170 600 235S960 150 1180 175s210 45 260 30V420H0Z" fill="#9bb29a" />
         {arvores.map(([x, y, r]) => (
            <g key={x}>
               <path d={`M${x} ${y}v60`} stroke="#1f3a34" strokeWidth="4" />
               <ellipse cx={x} cy={y} rx={r * 0.8} ry={r} fill="#3f6653" />
            </g>
         ))}
         <path d="M0 270c260-50 430 30 720 20s470-70 720-25v155H0Z" fill="#3f6653" />

         {/* rio */}
         <path d="M0 315c300-25 520 15 760 0s450-25 680-5v110H0Z" fill="#1f3a34" />
         <g stroke="#f2a65a" strokeWidth="4" strokeLinecap="round">
            <path d="M620 340h190M660 358h110M695 376h45M540 388h60M880 360h70" />
         </g>

         {/* canoa */}
         <g className="canoa">
            <path d="M790 308q85 42 190-4-30 48-95 46t-95-42Z" fill="#e4572e" />
            <circle cx="885" cy="262" r="11" fill="#f3e9d8" />
            <path d="M872 320l5-40q9-9 18 0l8 40Z" fill="#f2a65a" />
            <path d="M862 280l62 82" stroke="#f3e9d8" strokeWidth="5" strokeLinecap="round" />
         </g>

         {/* juncos */}
         {juncos.map((x, i) => (
            <g key={x} stroke="#f3e9d8" strokeWidth="3" strokeLinecap="round" fill="none">
               <path d={`M${x} 420q${i % 2 ? 12 : -12}-45 ${i % 2 ? 4 : -4}-${70 + (i % 3) * 18}`} />
               <ellipse
                  cx={x + (i % 2 ? 4 : -4)}
                  cy={350 - (i % 3) * 18}
                  rx="4" ry="13" fill="#f2a65a" stroke="none"
               />
            </g>
         ))}
      </svg>
   )
}

export default function EmBrevePage() {
   const [email, setEmail] = useState("")
   const [enviado, setEnviado] = useState<boolean>(false)

   function subscrever(e: React.FormEvent) {
      e.preventDefault()
      // TODO: enviar o email para a tua API
      setEnviado(true)
   }

   return (
      <main className="relative flex min-h-svh flex-col overflow-hidden bg-[#f3e9d8] font-['Figtree',sans-serif] text-[#1f3a34]">
         <style>{`
            @media (prefers-reduced-motion: no-preference) {
               .canoa { animation: boiar 5s ease-in-out infinite; }
               @keyframes boiar { 50% { transform: translateY(6px); } }
            }
         `}</style>

         {/* sol em faixas */}
         <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 size-40 rounded-full bg-linear-to-b from-[#f2a65a] to-[#e4572e] lg:right-[9%] lg:top-24 lg:size-96"
            style={{ maskImage: "repeating-linear-gradient(#000 0 26px, transparent 26px 32px)" }}
         />

         <header className="relative mx-auto w-full max-w-6xl px-6 pt-8">
            <p className="font-['Fraunces',serif] text-2xl font-semibold italic">
               Rio Manso
               <span className="ml-3 font-['Figtree',sans-serif] text-sm font-medium not-italic">
                  cerveja artesanal
               </span>
            </p>
         </header>

         <section className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-16">
            <h1 className="max-w-3xl font-['Fraunces',serif] text-5xl font-light leading-[0.98] tracking-tight md:text-8xl">
               Ainda está a <em className="font-semibold text-[#b83d1b]">fermentar.</em>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8">
               Deixe o seu email. Avisamos quando abrirmos e guardamos um desconto para o primeiro pedido.
            </p>

            <div className="mt-8 max-w-md" aria-live="polite">
               {enviado ? (
                  <p className="rounded-2xl bg-[#1f3a34] px-6 py-4 text-[#f3e9d8]">
                     Está na lista! Vamos escrever para <strong>{email}</strong>.
                  </p>
               ) : (
                  <form
                     onSubmit={subscrever}
                     className="flex flex-col gap-2 sm:flex-row sm:border-b-2 sm:border-[#1f3a34] sm:pb-2"
                  >
                     <label htmlFor="email" className="sr-only">Email</label>
                     <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="o.seu@email.com"
                        className="min-w-0 flex-1 rounded-full bg-white/60 px-5 py-3 placeholder:text-[#1f3a34]/60 focus-visible:outline-2 focus-visible:outline-[#b83d1b] sm:bg-transparent sm:px-1"
                     />
                     <button className="rounded-full bg-[#1f3a34] px-7 py-3 font-semibold text-[#f3e9d8] transition-colors hover:bg-[#b83d1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b83d1b]">
                        Avisem-me
                     </button>
                  </form>
               )}
            </div>
         </section>

         <Paisagem />
      </main>
   )
}

export const Head: HeadFC = () => (
   <>
      <SEO title="Brevemente" />
   </>
)