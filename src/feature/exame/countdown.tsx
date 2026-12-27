import React from 'react'

import { useCountdown } from "@/lib/hooks/use-countdow"

const EXAM_DATE = new Date("2027-01-15T08:00:00")
export function Countdown() {
   const t = useCountdown(EXAM_DATE)
   const units = [
      ["Dias", t?.dias],
      ["Horas", t?.horas],
      ["Minutos", t?.minutos],
      ["Segundos", t?.segundos],
   ] as const

   return (
      <div role="timer" aria-label="Tempo até ao exame" className="grid grid-cols-4 gap-2 sm:gap-4">
         {units.map(([label, value]) => (
            <div key={label} className="flex flex-col items-start border-l-2 border-[#F5B800]/60 pl-3 sm:pl-4">
               <span className="font-(family-name:--font-display) text-5xl font-extrabold leading-none tabular-nums tracking-tight text-white sm:text-7xl lg:text-8xl">
                  {value === undefined ? "--" : String(value).padStart(2, "0")}
               </span>
               <span className="mt-2 text-xs text-white/60 sm:text-sm">{label}</span>
            </div>
         ))}
      </div>
   )
}