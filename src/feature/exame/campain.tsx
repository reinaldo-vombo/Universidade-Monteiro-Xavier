import { formatDateShort } from '@/lib/helpers/date';
import { TAdmitionExameFase } from '@/types';
import React from 'react'

export type Campanha =
   | { estado: "a-carregar" }
   | { estado: "erro" }
   | { estado: "fechada" }
   | { estado: "aberta"; periodo: string; exames: string; taxa: string };

const display = "font-['Barlow_Condensed',sans-serif] font-bold";
const WHATSAPP = "https://wa.me/244991640259";
const foco = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#3A9BD9]";

export type Phase = {
   id: number;
   name: string;
   ordem: number; // nomes iguais aos da sua API
   startDate: string;
   endDate: string;
   duoDate: string | null;
   building: { title: string } | null;
   room: { roomNumber: string } | null;
};

type Status = "open" | "pending" | "closed" | "completed";

function getPhaseStatus(phase: TAdmitionExameFase, now: Date): Status {
   if (now > new Date(phase.endDate)) return "completed";
   if (!phase.duoDate) return "pending";
   return now <= new Date(phase.duoDate) ? "open" : "closed";
}

// UTC mostra as horas tal como estão nos seus dados
const formatDate = (iso: string, options: Intl.DateTimeFormatOptions) =>
   new Intl.DateTimeFormat("pt-PT", { timeZone: "UTC", ...options }).format(new Date(iso));

const formatLongDate = (iso: string) =>
   formatDate(iso, { day: "numeric", month: "long", year: "numeric" });

const formatTime = (iso: string) => formatDate(iso, { hour: "2-digit", minute: "2-digit" });

function getTimeLeft(iso: string, now: Date) {
   const toDayNumber = (date: Date) => Math.floor(date.getTime() / 86_400_000);
   const daysLeft = toDayNumber(new Date(iso)) - toDayNumber(now);
   if (daysLeft === 0) return "Termina hoje";
   return daysLeft === 1 ? "Falta 1 dia" : `Faltam ${daysLeft} dias`;
}

const statusLabels: Record<Status, string> = {
   open: "Inscrições abertas",
   pending: "Prazo por anunciar",
   closed: "Inscrições encerradas",
   completed: "Exame realizado",
};

type Props = {
   phases: TAdmitionExameFase[];
   fee?: string;
   onRetry?: () => void;
   now?: Date; // útil para testar outras datas
};

export function Campaign({ phases, fee, onRetry, now = new Date() }: Props) {
   if (phases?.length === 0) {
      return (
         <div className="rounded-2xl border-2 border-dashed border-[#071A3D]/25 p-8 text-[#071A3D]">
            <p>Ainda não há fases de exame publicadas.</p>
            {onRetry && (
               <button type="button" onClick={onRetry} className="mt-3 font-semibold underline underline-offset-4">
                  Atualizar
               </button>
            )}
         </div>
      );
   }

   const sortedPhases = [...phases]
      .sort((a, b) => a.ordem - b.ordem)
      .map((phase) => ({ ...phase, status: getPhaseStatus(phase, now) }));

   const openPhase = sortedPhases.find((phase) => phase.status === "open");
   const hasPendingPhase = sortedPhases.some((phase) => phase.status === "pending");

   return (
      <div className="overflow-hidden rounded-2xl border border-[#071A3D]/15 text-[#071A3D]">
         <div className="grid gap-8 bg-[#071A3D] p-6 text-white md:grid-cols-[1fr_auto] md:items-end md:p-10">
            <div>
               <h3 className={`${display} text-4xl leading-tight md:text-5xl`}>
                  {openPhase
                     ? "Inscrições abertas"
                     : hasPendingPhase
                        ? "Próxima fase por anunciar"
                        : "Inscrições encerradas"}
               </h3>
               <p className="mt-3 max-w-lg text-white/80">
                  {openPhase
                     ? `${openPhase.name}. Inscreva-se até ${formatDateShort(openPhase.duoDate!)}.`
                     : hasPendingPhase
                        ? "O prazo de inscrição será publicado em breve."
                        : "Não há nenhuma fase aberta. Aguarde a próxima campanha."}
               </p>
            </div>

            {openPhase && (
               <div className="md:text-right">
                  <p className={`${display} text-4xl text-[#F2B21B] md:text-6xl`}>
                     {openPhase.duoDate && (
                        <>
                           {getTimeLeft(openPhase.duoDate.toDateString()!, now)}
                        </>
                     )}
                  </p>
                  {fee && <p className="mt-2 text-white/80">Taxa de inscrição: {fee}</p>}
               </div>
            )}
         </div>

         <ol className="bg-white px-6 md:px-10">
            {sortedPhases.map((phase, index) => {
               const isOpen = phase.id === openPhase?.id;
               const isCompleted = phase.status === "completed";
               const isFirst = index === 0;
               const isLast = index === sortedPhases.length - 1;

               return (
                  <li key={phase.id} className="relative pl-10">
                     {/* linha e paragem */}
                     <span
                        aria-hidden="true"
                        className={`absolute left-2.25 w-1 bg-[#F2B21B] ${isFirst ? "top-10" : "top-0"} ${isLast ? "h-10" : "bottom-0"
                           } ${isFirst && isLast ? "hidden" : ""}`}
                     />
                     <span
                        aria-hidden="true"
                        className={`absolute left-0 top-[1.9rem] size-5.5 rounded-full border-4 border-[#F2B21B] ${isOpen ? "bg-[#071A3D] ring-4 ring-[#F2B21B]/30" : isCompleted ? "bg-[#F2B21B]" : "bg-white"
                           }`}
                     />

                     <div
                        className={`grid gap-4 py-7 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8 ${isFirst ? "" : "border-t border-[#071A3D]/10"
                           }`}
                     >
                        <div>
                           <h4 className="text-lg font-bold">{phase.name}</h4>
                           <p
                              className={`mt-2 inline-block rounded-md px-2.5 py-1 text-sm font-semibold ${phase.status === "open" ? "bg-[#F2B21B]" : "bg-[#071A3D]/10"
                                 }`}
                           >
                              {statusLabels[phase.status]}
                           </p>
                        </div>

                        <dl>
                           <dt className="text-sm text-[#071A3D]/70">Exame</dt>
                           <dd className="font-semibold">{formatLongDate(phase.startDate.toDateString())}</dd>
                           <dd>das {formatTime(phase.startDate.toDateString())} às {formatTime(phase.endDate.toDateString())}</dd>
                        </dl>

                        <dl>
                           <dt className="text-sm text-[#071A3D]/70">Local</dt>
                           <dd className="font-semibold">{phase.building?.title ?? "Por definir"}</dd>
                           {phase.room && phase.room.roomNumber !== "Por definir" && (
                              <dd>{phase.room.roomNumber}</dd>
                           )}
                           <dd className="mt-2 text-sm text-[#071A3D]/70">
                              {phase.duoDate ? `Prazo: ${formatLongDate(phase.duoDate.toDateString())}` : "Prazo: por definir"}
                           </dd>
                        </dl>
                     </div>
                  </li>
               );
            })}
         </ol>
      </div>
   );
}