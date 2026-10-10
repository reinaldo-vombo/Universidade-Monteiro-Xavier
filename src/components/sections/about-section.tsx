// components/sections/AboutSection.tsx
import React from 'react'

export function AboutSection() {

   return (
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
         <div className="grid md:grid-cols-2 gap-14 md:gap-10 items-center">

            <div>
               <p className="uppercase text-xs tracking-[0.25em] text-white/40 mb-6">A nossa história</p>

               <h1 className="font-display text-4xl md:text-5xl leading-[1.15] mb-8">
                  <span className="text-white">O seu futuro. </span>
                  <span className="accent">A nossa dedicação.</span>
                  <span className="text-white"> A sua conquista. </span>
                  <span className="accent">Forme conhecimento.</span>
                  <span className="text-white"> Construa carreira. </span>
                  <span className="accent">Transforme Angola.</span>
               </h1>

               <p className="text-white/55 text-sm md:text-base leading-relaxed max-w-md mb-10">
                  Há mais de duas décadas formamos profissionais que hoje lideram empresas,
                  hospitais, tribunais e salas de aula por todo o país. Juntos, atravessámos
                  desafios, celebrámos conquistas e escrevemos uma história de ensino superior
                  com propósito.
               </p>

               <div className="flex flex-wrap gap-x-14 gap-y-8 mb-10">
                  <div>
                     <p className="font-display text-3xl md:text-4xl accent">12K+</p>
                     <p className="text-white/40 text-xs md:text-sm mt-1">Alunos formados</p>
                  </div>
                  <div>
                     <p className="font-display text-3xl md:text-4xl accent">24</p>
                     <p className="text-white/40 text-xs md:text-sm mt-1">Anos de história</p>
                  </div>
                  <div>
                     <p className="font-display text-3xl md:text-4xl accent">92%</p>
                     <p className="text-white/40 text-xs md:text-sm mt-1">Empregabilidade</p>
                  </div>
               </div>

               <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                     <img src="https://i.pravatar.cc/64?img=12" className="w-9 h-9 rounded-full border-2 border-[#141F33] object-cover" alt="Ex-aluno" />
                     <img src="https://i.pravatar.cc/64?img=32" className="w-9 h-9 rounded-full border-2 border-[#141F33] object-cover" alt="Ex-aluna" />
                     <img src="https://i.pravatar.cc/64?img=47" className="w-9 h-9 rounded-full border-2 border-[#141F33] object-cover" alt="Ex-aluno" />
                  </div>

                  <button className="group flex items-center gap-3" type="button">
                     <span className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center group-hover:border-white/60 transition-colors">
                        <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
                           <path d="M1 1L11 7L1 13V1Z" fill="#C9B380" />
                        </svg>
                     </span>
                     <span className="text-xs tracking-[0.2em] uppercase text-white/70 group-hover:text-white transition-colors">
                        Ver apresentação
                     </span>
                  </button>
               </div>
            </div>

            <div className="relative">
               <div className="grid grid-cols-2 gap-4">
                  <div className="relative rounded-xl overflow-hidden aspect-3/4 mt-10">
                     <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80"
                        className="w-full h-full object-cover" alt="Formatura na universidade" />
                     <div className="absolute top-3 left-3 flex gap-2">
                        <span className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-[#141F33]/70 backdrop-blur text-white/90 border border-white/10">Campus</span>
                        <span className="text-[10px] font-medium px-2.5 py-1 rounded-full" style={{ background: "#C9B380", color: "#141F33" }}>Formatura</span>
                     </div>
                  </div>

                  <div className="relative rounded-xl overflow-hidden aspect-3/4">
                     <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80"
                        className="w-full h-full object-cover" alt="Aula em laboratório" />
                     <div className="absolute top-3 left-3 flex gap-2">
                        <span className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-[#141F33]/70 backdrop-blur text-white/90 border border-white/10">Ensino</span>
                        <span className="text-[10px] font-medium px-2.5 py-1 rounded-full" style={{ background: "#C9B380", color: "#141F33" }}>Laboratório</span>
                     </div>
                  </div>
               </div>
            </div>

         </div>
      </div>
   )
}