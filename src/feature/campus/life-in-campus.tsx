import { Link } from 'gatsby'
import React, { useState } from 'react'
import cover from '@images/banner.png'
import { images } from '@/images'
import { CONTENT } from '@/constants/site-content'
// npm i @fontsource-variable/bricolage-grotesque

const COVER = cover

type Level = {
   id: string
   label: string
   image: string
   caption: string
}

const LEVELS: Level[] = [
   {
      id: 'graduacao',
      label: 'Graduação',
      image: images.campus1,
      caption: 'Aulas, laboratórios e intervalos no pátio, do primeiro ao último ano.',
   },
   {
      id: 'pos-graduacao12',
      label: 'Pós-graduação',
      image: images.campus8,
      caption: 'Investigação, seminários e orientação de perto, no ritmo de quem já trabalha.',
   },
]

const DEFAULT_CAPTION = 'Escolha um nível e veja o dia a dia de quem estuda aqui.'

const FONT = "'Bricolage Grotesque Variable', system-ui, sans-serif"

const LifeInCampus = () => {
   const [selected, setSelected] = useState<Level | null>(null)

   const activeImage = selected?.image ?? COVER
   const layers = [COVER, ...LEVELS.map((l) => l.image)]

   const toggle = (level: Level) => setSelected((cur) => (cur?.id === level.id ? null : level))

   return (
      <section
         className="relative isolate flex min-h-160 h-[87svh] overflow-hidden bg-[#0E2A22] text-[#F5F6F0]"
         style={{ fontFamily: FONT }}
         aria-labelledby="life-in-campus-title"
      >
         {/* Camadas de fundo: todas montadas, só a opacidade muda (troca suave, sem piscar) */}
         {layers.map((src) => (
            <img
               key={src}
               src={src}
               alt=""
               aria-hidden="true"
               className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none ${src === activeImage ? 'opacity-100' : 'opacity-0'
                  }`}
            />
         ))}

         {/* Véu para legibilidade: mais denso embaixo, onde está o texto */}
         <div
            className="absolute inset-0 -z-10"
            style={{
               background:
                  'linear-gradient(to top, rgba(14,42,34,.92) 0%, rgba(14,42,34,.55) 38%, rgba(14,42,34,.12) 70%, rgba(14,42,34,.35) 100%)',
            }}
         />

         <div className="container relative flex h-full flex-col justify-end gap-10 pb-10 pt-24 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-14">
            {/* Título + CTA */}
            <div className="lg:col-span-7">
               <h1
                  id="life-in-campus-title"
                  className="text-[clamp(3.25rem,10.5vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.045em]"
                  style={{ fontVariationSettings: "'wdth' 80" }}
               >
                  {CONTENT.acronym}
                  <br />
                  no campus
               </h1>

               <p className="mt-6 max-w-[34ch] text-lg leading-snug text-[#F5F6F0]/85" aria-live="polite">
                  {selected?.caption ?? DEFAULT_CAPTION}
               </p>

               <Link
                  to="/vida-no-campus"
                  className="mt-8 inline-flex items-center rounded-full bg-[#F2B632] px-7 py-3.5 text-base font-semibold text-[#0E2A22] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline ocus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#F5F6F0] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
               >
                  {selected ? `Ver como é a ${selected.label.toLowerCase()}` : 'Ver como é'}
               </Link>
            </div>

            {/* Seletor de nível */}
            <div className="lg:col-span-5 lg:justify-self-end">
               <div className="flex gap-4" role="group" aria-label="Nível de ensino">
                  {LEVELS.map((level) => {
                     const isActive = selected?.id === level.id
                     return (
                        <button
                           key={level.id}
                           type="button"
                           onClick={() => toggle(level)}
                           aria-pressed={isActive}
                           className={`group relative aspect-4/5 w-[calc(50%-0.5rem)] overflow-hidden rounded-[14px] text-left outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#F5F6F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E2A22] motion-reduce:transition-none sm:w-44 lg:w-52 ${isActive
                              ? 'ring-2 ring-[#F2B632] ring-offset-2 ring-offset-[#0E2A22] lg:-translate-y-3'
                              : 'opacity-75 hover:opacity-100'
                              }`}
                        >
                           <img
                              src={level.image}
                              alt={`Estudantes da ${level.label.toLowerCase()}`}
                              width={300}
                              height={375}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                           />
                           <span
                              className="absolute inset-x-0 bottom-0 px-3.5 pb-3 pt-10 text-base font-semibold leading-tight"
                              style={{ background: 'linear-gradient(to top, rgba(14,42,34,.9), transparent)' }}
                           >
                              {level.label}
                           </span>
                        </button>
                     )
                  })}
               </div>
            </div>
         </div>
      </section>
   )
}

export default LifeInCampus