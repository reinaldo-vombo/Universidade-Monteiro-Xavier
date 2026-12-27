import React from 'react'

import { ArrowRight } from "lucide-react";
import { Countdown } from "./countdown";
import { CONTENT } from '@/constants/site-content';

const VAGAS = 4075
export function Hero() {
   return (
      <section className="relative overflow-hidden bg-[#071A3A] text-white">
         {/* quadriculado de folha de prova */}
         <div
            aria-hidden
            className="absolute inset-0 opacity-[0.07]"
            style={{
               backgroundImage:
                  "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
               backgroundSize: "32px 32px",
            }}
         />
         <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#071A3A] to-transparent" />

         <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-24 lg:py-28">
            <p className="text-sm text-[#F5B800]">{CONTENT.title}</p>
            <h1 className="mt-3 max-w-3xl font-(family-name:--font-display) text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
               Exame de Acesso {new Date().getFullYear()}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
               O processo para entrares num curso de graduação da {CONTENT.acronym}. Vê as áreas,
               as disciplinas que vão sair na prova e inscreve-te antes que o tempo acabe.
            </p>

            <div className="mt-12 lg:mt-16">
               <Countdown />
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
               <a
                  href="/inscricao"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#F5B800] px-6 py-3.5 font-semibold text-[#071A3A] transition hover:bg-[#ffc933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
               >
                  Inscrever-me agora
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
               </a>
               <a href="#topicos" className="px-2 py-3.5 font-medium text-white underline-offset-4 hover:underline">
                  Ver o que vai sair na prova
               </a>
               <p className="w-full text-sm text-white/70 sm:ml-auto sm:w-auto sm:text-right">
                  <span className="font-(family-name:--font-display) text-2xl font-bold text-white">
                     {VAGAS.toLocaleString("pt-AO")}
                  </span>{" "}
                  vagas disponíveis este ano
               </p>
            </div>
         </div>
      </section>
   )
}