import React from "react";
import { Marquee } from "@/components/ui/marquee";
import { TeacherCard } from "./teacher-card";


export default function ProfessoresMarquee({ professores }: { professores: any[] }) {
   if (professores.length === 0) return null;

   return (
      <section aria-labelledby="professores-titulo" className="py-20">
         <h2 id="professores-titulo" className="container mx-auto mb-10 px-5 text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Professores do curso
         </h2>

         <Marquee pauseOnHover className="[--duration:35s] [--gap:1.5rem] motion-reduce:overflow-x-auto motion-reduce:[&>div]:animate-none">
            {professores.map((professor) => (
               <TeacherCard key={professor.name} {...professor} />
            ))}
         </Marquee>
      </section>
   );
}