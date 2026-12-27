import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export type Cadeira = { name: string; year: number; semester: number };

type FiltroProps = {
   rotulo: string;
   opcoes: number[];
   valor: number;
   texto: (n: number) => string;
   onChange: (n: number) => void;
};

function Filtro({ rotulo, opcoes, valor, texto, onChange }: FiltroProps) {
   return (
      <div role="group" aria-label={rotulo} className="flex flex-wrap gap-2">
         {[0, ...opcoes].map((n) => (
            <button
               key={n}
               type="button"
               aria-pressed={valor === n}
               onClick={() => onChange(n)}
               className={`rounded-full border border-[#07123A]/20 px-4 py-2 text-sm font-semibold transition-colors ${valor === n ? "bg-[#07123A] text-white" : "hover:bg-[#E9EEFB]"
                  }`}
            >
               {n === 0 ? "Todos" : texto(n)}
            </button>
         ))}
      </div>
   );
}

export default function AssimentsSection({ cadeiras }: { cadeiras: Cadeira[] }) {
   const [ano, setAno] = React.useState(0); // 0 = todos
   const [semestre, setSemestre] = React.useState(0);

   if (!cadeiras.length) return null;

   const anos = [...new Set(cadeiras.map((c) => c.year))].sort((a, b) => a - b);
   const semestres = [...new Set(cadeiras.map((c) => c.semester))].sort((a, b) => a - b);
   const visiveis = cadeiras
      .filter((c) => (!ano || c.year === ano) && (!semestre || c.semester === semestre))
      .sort((a, b) => a.year - b.year || a.semester - b.semester);

   return (
      <section className="container mx-auto px-5 py-20 md:py-28">
         <h2 className="font-['Fraunces',serif] text-5xl md:text-7xl">Plano de estudos.</h2>

         <div className="my-10 flex flex-wrap justify-between gap-4">
            <Filtro rotulo="Ano" opcoes={anos} valor={ano} texto={(n) => `${n}º ano`} onChange={setAno} />
            <Filtro rotulo="Semestre" opcoes={semestres} valor={semestre} texto={(n) => `${n}º semestre`} onChange={setSemestre} />
         </div>

         {visiveis.length === 0 && <p>Não há cadeiras para este filtro.</p>}

         <ul className="grid gap-px border border-[#07123A]/15 bg-[#07123A]/15 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence initial={false} mode="popLayout">
               {visiveis.map((c) => (
                  <motion.li
                     layout
                     key={`${c.year}-${c.semester}-${c.name}`}
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     className="flex min-h-56 flex-col justify-between bg-white p-6"
                  >
                     <span className="self-start rounded border border-[#07123A]/20 bg-[#E9EEFB] px-2 py-1 text-xs font-semibold">
                        {c.semester}º semestre
                     </span>
                     <h3 className="my-6 font-['Fraunces',serif] text-3xl leading-tight">{c.name}</h3>
                     <p className="text-sm font-semibold">{c.year}º ano</p>
                  </motion.li>
               ))}
            </AnimatePresence>
         </ul>
      </section>
   );
}