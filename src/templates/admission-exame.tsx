import React from "react";
import { HeadFC, Link } from "gatsby";
import { Campaign } from "@/feature/exame/campain";
import { Poster } from "@/feature/exame/poster";
import { Offer } from "@/feature/exame/offer";
import { SEO } from "@/components/seo/seo";
import { FASES } from "@/constants/data/fases";
import { TAdmitionExameFase } from "@/types";
import MorphModal from "@/components/shared/modal";
import AdmitionExameForm from "@/forms/adimition-registration";

const WHATSAPP = "https://wa.me/244991640259";
const display = "font-['Barlow_Condensed',sans-serif] font-bold";
const foco = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#3A9BD9]";

export default function AdmitionPortal({ fases, onRepetir }: { fases: TAdmitionExameFase[]; onRepetir?: () => void }) {
   const exameFase = fases?.length > 0 ? fases : FASES
   const cap: any = { estado: "aberta" }
   const aberta = cap.estado === "aberta";

   const partilhar = async () => {
      const dados = { title: "Inscrições IMETRO 2026/2027", url: window.location.href };
      try {
         if (navigator.share) await navigator.share(dados);
         else {
            await navigator.clipboard.writeText(dados.url);
            window.alert("Ligação copiada.");
         }
      } catch {
         // a pessoa cancelou a partilha
      }
   };

   return (
      <section className="overflow-x-hidden bg-white font-['Barlow',sans-serif] text-[#071A3D]">
         <div className="relative bg-[#071A3D] text-white">
            <header className="relative z-60 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6">
               <nav aria-label="Candidatura" className="flex flex-wrap gap-x-6 gap-y-2 font-semibold lg:rounded-md lg:bg-[#071A3D] lg:px-4 lg:py-2">
                  <Link to="/candidatura/resultado" className={`hover:underline ${foco}`}>Consultar candidatura</Link>
                  <Link to="/candidatura/lista-de-resultados" className={`hover:underline ${foco}`}>Resultado do exame</Link>
               </nav>
            </header>

            <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.1fr_0.9fr]">
               <div className="px-5 pb-16 pt-6 lg:pb-24 lg:pt-12">
                  <h1 className={`${display} text-[clamp(4.5rem,12vw,9.5rem)] leading-[0.85] tracking-tight`}>
                     Inscrições
                     <span className="block text-[#F2B21B]">2026/2027</span>
                  </h1>
                  <p className="mt-8 max-w-[34ch] text-2xl font-semibold leading-snug">
                     Faz parte de uma das 5 melhores instituições de ensino superior do país.
                  </p>
                  <p className="mt-4 max-w-[52ch] leading-relaxed text-white/75">
                     Escolhe o curso, preenche a ficha e acompanha a tua candidatura online.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-5">
                     {aberta ? (
                        <MorphModal className="max-w-4xl bg-[#071A3D] text-white" title="Formulario de Incrição" triggerStyle='bg-white text-lg font-bold' trigger={<p>Fazer incrição</p>}>
                           <AdmitionExameForm academicFalcultyId="h" />
                        </MorphModal>
                     ) : (
                        <a href="#cursos" className={`rounded-md bg-[#F2B21B] px-8 py-4 text-lg font-bold text-[#071A3D] hover:bg-white ${foco}`}>
                           Ver os cursos
                        </a>
                     )}
                     <button type="button" onClick={partilhar} className={`font-semibold underline underline-offset-4 ${foco}`}>
                        Partilhar com um colega
                     </button>
                  </div>
               </div>

               <div className="relative isolate flex items-center px-10 py-14">
                  <div aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 w-screen bg-[#F2B21B] lg:-top-28 lg:[clip-path:polygon(9rem_0,100%_0,100%_100%,0_100%)]" />
                  <Poster />
               </div>
            </div>
         </div>

         <section aria-label="Estado da campanha" className="bg-[#EAF3FA]">
            <div className="mx-auto max-w-6xl px-5 py-8">
               <Campaign phases={exameFase} onRetry={onRepetir} />
            </div>
         </section>

         <Offer fases={exameFase} />

         <section aria-label="Atendimento" className="grid md:grid-cols-2">
            <div className="bg-[#3A9BD9] px-6 py-16 md:px-12">
               <h2 className={`${display} text-5xl leading-none`}>Vais entrar este ano?</h2>
               <p className="mt-4 max-w-[45ch] text-lg">
                  Este portal e o Robô IMETRO tratam da inscrição, do pagamento da taxa e da matrícula dos novos candidatos.
               </p>
            </div>
            <div className="bg-[#071A3D] px-6 py-16 text-white md:px-12">
               <h2 className={`${display} text-5xl leading-none`}>Já estudas no IMETRO?</h2>
               <p className="mt-4 max-w-[45ch] text-lg">
                  Propinas, rematrícula, declarações e certificados são tratados no Atendimento Geral.
               </p>
               <a href={WHATSAPP} className={`mt-7 inline-block rounded-md bg-white px-6 py-4 font-bold text-[#071A3D] ${foco}`}>
                  WhatsApp +244 991 640 259
               </a>
            </div>
         </section>
      </section>
   );
}
export const Head: HeadFC = () => <SEO title='Inscrições do exame de acesso' keyWords={['Exame de acesso', 'Inscrições do exame de acesso', 'IMETRO']} />