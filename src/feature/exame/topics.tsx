import React from 'react'

import { FileDown } from "lucide-react";
const areas = [
   {
      nome: "Ciências Exactas",
      unidades: ["Faculdade de Ciências Naturais", "Faculdade de Engenharia"],
      disciplinas: ["Língua Portuguesa", "Biologia", "Matemática", "Física", "Química", "Desenho"],
      pdf: "/topicos/ciencias-exactas.pdf",
   },
   {
      nome: "Ciências da Saúde",
      unidades: ["Faculdade de Medicina", "Instituto de Ciências da Saúde"],
      disciplinas: ["Língua Portuguesa", "Biologia", "Matemática", "Química"],
      pdf: "/topicos/ciencias-da-saude.pdf",
   },
   {
      nome: "Ciências Sociais e Humanas", // TODO: confirmar nome da área
      unidades: [
         "Escola de Hotelaria e Turismo",
         "Faculdade de Humanidades",
         "Instituto da Educação Física e Desportos",
      ],
      disciplinas: ["Língua Portuguesa", "Matemática", "Cultura Geral"],
      pdf: "/topicos/ciencias-sociais.pdf",
   },
]
export function Topicos() {
   return (
      <section id="topicos" className="bg-[#EEF2F8] py-16 sm:py-24">
         <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-(family-name:--font-display) text-3xl font-bold tracking-tight text-[#0B2A5B] sm:text-4xl">
               O que vai sair na tua prova
            </h2>
            <p className="mt-3 max-w-xl text-[#0B2A5B]/70">
               Escolhe a tua área, confirma as disciplinas e descarrega os tópicos em PDF.
            </p>

            <div className="mt-10 border-t-2 border-[#0B2A5B]">
               {areas.map((a) => (
                  <article
                     key={a.nome}
                     className="grid gap-5 border-b border-[#0B2A5B]/15 py-8 lg:grid-cols-[1.1fr_1.4fr_auto] lg:items-center lg:gap-10"
                  >
                     <div>
                        <h3 className="font-(family-name:--font-display) text-2xl font-bold text-[#0B2A5B]">
                           {a.nome}
                        </h3>
                        <ul className="mt-2 space-y-0.5 text-sm text-[#0B2A5B]/70">
                           {a.unidades.map((u) => (
                              <li key={u}>{u}</li>
                           ))}
                        </ul>
                     </div>

                     <ul className="flex flex-wrap gap-2" aria-label={`Disciplinas de ${a.nome}`}>
                        {a.disciplinas.map((d) => (
                           <li
                              key={d}
                              className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-[#0B2A5B] ring-1 ring-[#0B2A5B]/15"
                           >
                              {d}
                           </li>
                        ))}
                     </ul>

                     <a
                        href={a.pdf}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0B2A5B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#071A3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
                     >
                        <FileDown className="size-4" />
                        Descarregar tópicos
                     </a>
                  </article>
               ))}
            </div>
         </div>
      </section>
   )
}