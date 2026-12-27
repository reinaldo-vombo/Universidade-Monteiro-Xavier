import React from 'react'
import { ArrowRight } from "lucide-react"
import { Iphone17Pro } from "@/components/ui/iphone-17-pro" // ajusta o caminho
import { images } from "@/images"

const INSCRICAO_URL = "/candidatura/inscricao-exames-de-acesso" // TODO: link real da página de inscrição
const LOGIN_URL = "/candidatura/listas"         // TODO: opcional, para quem já tem conta

const passos = [
   {
      titulo: "Ja me registei",
      texto: "Usa o teu número do Bilhete de Identidade.",
   },
   {
      titulo: "Escolhe a área e o curso",
      texto: "Confirma as disciplinas da prova antes de avançar.",
   },
   {
      titulo: "Paga a taxa de inscrição",
      texto: "O valor e as formas de pagamento estão no edital.",
   },
   {
      titulo: "Guarda o comprovativo",
      texto: "Nele vês a data e o local da tua prova.",
   },
]

export function Inscricoes() {
   return (
      <section id="inscricao" className="relative overflow-hidden bg-[#0B2A5B] text-white">
         <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:pt-24">
            {/* Texto + passos */}
            <div className="pb-4 lg:pb-24">
               <h2 className="max-w-xl font-(family-name:--font-display) text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                  Inscreve-te online, sem sair de casa
               </h2>
               <p className="mt-4 max-w-lg text-white/75">
                  Todo o processo é feito no telemóvel ou no computador, em quatro passos.
               </p>

               <ol className="relative mt-10 space-y-7 border-l border-white/20 pl-8">
                  {passos.map((p, i) => (
                     <li key={p.titulo} className="relative">
                        <span className="absolute -left-12.25 flex size-9 items-center justify-center rounded-full bg-[#F5B800] font-(family-name:--font-display) text-sm font-bold text-[#071A3A] ring-4 ring-[#0B2A5B]">
                           {i + 1}
                        </span>
                        <h3 className="font-semibold">{p.titulo}</h3>
                        <p className="mt-1 text-sm text-white/70">{p.texto}</p>
                     </li>
                  ))}
               </ol>

               <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                     href={INSCRICAO_URL}
                     className="group inline-flex items-center gap-2 rounded-md bg-[#F5B800] px-6 py-3.5 font-semibold text-[#071A3A] transition hover:bg-[#ffc933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                     Ir para a página de inscrição
                     <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </a>
                  <a
                     href={LOGIN_URL}
                     className="font-medium text-white underline-offset-4 hover:underline"
                  >
                     Já tenho conta
                  </a>
               </div>
            </div>

            {/* Telemóvel cortado pela base da section */}
            <div className="flex justify-center self-end">
               <Iphone17Pro
                  src={images.exameBanner} // captura da página de inscrição
                  aria-hidden
                  className="h-auto w-57.5 translate-y-12 text-[#071A3A] drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)] sm:w-70 lg:w-[320px]"
               />
            </div>
         </div>
      </section>
   )
}