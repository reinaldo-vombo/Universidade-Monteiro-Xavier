
import React, { useState } from "react";
import EmptyState from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Turno, useCursos } from "@/lib/hooks/queries/use-cursos";
import MorphModal from "@/components/shared/modal";
import AdmitionExameForm from "@/forms/adimition-registration";
import { TAdmitionExameFase } from "@/types";
import NewsLatter from "@/forms/news-latter";

const now = new Date();
const turnos: ("Todos" | Turno)[] = ["Todos", "Manhã", "Tarde", "Noite"];
const display = "font-['Barlow_Condensed',sans-serif] font-bold";
const foco = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#3A9BD9]";

function getPhaseStatus(phase: TAdmitionExameFase, now: Date): any {
   if (now > new Date(phase.endDate)) return "completed";
   if (!phase.duoDate) return "pending";
   return now <= new Date(phase.duoDate) ? "open" : "closed";
}

export function Offer({ fases }: { fases: any }) {
   const cursos = useCursos();
   const [turno, setTurno] = useState<(typeof turnos)[number]>("Todos");
   const visiveis = cursos.filter((c) => turno === "Todos" || c.shifts?.includes(turno));

   const temFaseAberta: boolean = fases.some((fase: any) => getPhaseStatus(fase, now) === "open");
   const hasOpenPhase = temFaseAberta;
   return (
      <section id="cursos" aria-labelledby="cursos-titulo" className="mx-auto max-w-6xl px-5 py-20">

         {hasOpenPhase ? (
            <>
               <div className="flex flex-wrap items-end justify-between gap-6">
                  <h2 id="cursos-titulo" className={`${display} text-5xl leading-none md:text-7xl`}>
                     Que curso vais fazer?
                  </h2>
                  <div role="group" aria-label="Filtrar por turno" className="flex flex-wrap gap-2">
                     {turnos.map((t) => (
                        <button
                           key={t}
                           type="button"
                           aria-pressed={turno === t}
                           onClick={() => setTurno(t)}
                           className={`rounded-md border-2 border-[#071A3D] px-4 py-2 font-semibold ${foco} ${turno === t ? "bg-[#071A3D] text-white" : "hover:bg-[#EAF3FA]"}`}
                        >
                           {t}
                        </button>
                     ))}
                  </div>
               </div>

               <p className="mt-6 text-[#071A3D]/70" aria-live="polite">
                  {visiveis.length} {visiveis.length === 1 ? "curso" : "cursos"}
               </p>

               <ul className="mt-3 border-t-2 border-[#071A3D]">
                  {visiveis.map((c) => (
                     <li key={c.slug} className="border-b border-[#071A3D]/15">
                        <MorphModal className="max-w-4xl bg-[#071A3D] text-white" title="Formulario de Incrição" triggerStyle='bg-white w-full text-lg font-bold' trigger={
                           <div className={`group grid gap-2 px-3 py-5 transition-colors hover:bg-[#F2B21B] md:grid-cols-[2fr_1fr_auto] md:items-center ${foco}`}>
                              <span>
                                 <span className={`${display} block text-3xl leading-tight`}>{c.name}</span>
                                 <span className="text-sm">{c.degree} em {c.departamento.acronym}</span>
                              </span>
                              <span className="text-sm font-semibold">{c.shifts?.join(", ") ?? "Turno a definir"}</span>
                              <span className="font-semibold underline-offset-4 group-hover:underline">Ver curso</span>
                           </div>}>
                           <AdmitionExameForm academicFalcultyId="h" />
                        </MorphModal>

                     </li>
                  ))}
               </ul>
            </>
         ) : (<EmptyState
            className="text-2xl font-bold"
            title="Inscrições encerradas"
            description="De momento, não estamos a aceitar novas inscrições. Deixe o seu contacto para ser notificado quando forem abertas novas fases de candidatura."
            iconStyle="size-11"
         >
            <NewsLatter />
         </EmptyState>)}

      </section>
   );
}