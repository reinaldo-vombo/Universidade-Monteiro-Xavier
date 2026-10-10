import { useQuery } from '@tanstack/react-query';
import { Link } from 'gatsby';
import React from 'react'
import { api } from '../../../lib/services/api';
import { TAcademicFaculty } from '../../../types';
import AdmitionExameForm from '../../../forms/adimition-registration';
import { useUrlParams } from '../../../lib/hooks/use-url-params';
import { ArrowLeft, FileText } from 'lucide-react';
type TProps = {
   data: TAcademicFaculty[]
}
const RegisterPage = () => {
   const { values } = useUrlParams({
      academicFalcultyId: '',
   });

   return (
      <div className="bg-[#0D0D0D] min-h-screen">

         {/* Hero */}
         <div className="relative overflow-hidden px-6 md:px-20 pt-36 pb-32">

            {/* Glow decorativo */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
               <div className="absolute -top-40 -left-40 size-96 rounded-full bg-blue-600/20 blur-[120px]" />
               <div className="absolute top-20 right-0 size-96 rounded-full bg-purple-600/10 blur-[120px]" />
               <div
                  className="absolute inset-0 opacity-[0.03]"
                  style={{
                     backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                     backgroundSize: '48px 48px',
                  }}
               />
            </div>

            <div className="relative">
               <Link
                  to="/exames-de-acesso"
                  className="group inline-flex items-center gap-2 text-xs tracking-widest text-white/40 uppercase hover:text-white/80 transition-colors mb-12"
               >
                  <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Todos os registos
               </Link>

               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
                  <span className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-white/60 font-medium tracking-wide">Candidaturas Abertas</span>
               </div>

               <h1 className="text-5xl md:text-7xl font-light text-white leading-none tracking-tight max-w-3xl">
                  Exames de Acesso
                  <span className="block text-white/30">— 2025</span>
               </h1>

               <p className="text-white/50 mt-6 text-lg font-light max-w-xl leading-relaxed">
                  Acompanha todas as fases do processo de candidatura e admissão, do registo à publicação de resultados.
               </p>

               {/* Mini indicadores de etapas */}
               <div className="flex flex-wrap items-center gap-6 mt-10">
                  {[
                     { step: '01', label: 'Registo' },
                     { step: '02', label: 'Pagamento' },
                     { step: '03', label: 'Exame' },
                     { step: '04', label: 'Resultado' },
                  ].map((item, idx) => (
                     <div key={item.step} className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                           <span className={`text-xs font-mono ${idx === 0 ? 'text-white' : 'text-white/30'}`}>
                              {item.step}
                           </span>
                           <span className={`text-sm ${idx === 0 ? 'text-white font-medium' : 'text-white/30'}`}>
                              {item.label}
                           </span>
                        </div>
                        {idx < 3 && <div className="w-8 h-px bg-white/10" />}
                     </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Card do formulário — flutua sobre o hero */}
         <div className="px-6 md:px-20 -mt-16 relative pb-20">
            <div className="rounded-2xl border border-white/10 bg-[#111111] shadow-2xl shadow-black/50 backdrop-blur-xl">
               <div className="p-6 md:p-10">
                  <div className="flex items-center gap-3 mb-8">
                     <div className="flex items-center justify-center size-10 rounded-full bg-white/5 border border-white/10">
                        <FileText className="size-4 text-white/70" />
                     </div>
                     <div>
                        <h2 className="text-white font-medium">Formulário de Candidatura</h2>
                        <p className="text-white/40 text-sm">Preencha os dados abaixo para iniciar o registo</p>
                     </div>
                  </div>

                  <AdmitionExameForm academicFalcultyId={values.academicFalcultyId} />
               </div>
            </div>
         </div>
      </div>
   )
}

export default RegisterPage;