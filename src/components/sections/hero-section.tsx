import React from 'react'
import { useEffect, useRef, useState } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import {
   Carousel,
   CarouselContent,
   CarouselItem,
   CarouselNext,
   CarouselPrevious,
   type CarouselApi,
} from '@/components/ui/carousel'
import { images } from '@/images'

const Images = [
   {
      image: images.banner1,
      title: 'Sua vida acadêmica, num só lugar.',
      description:
         'Acompanhe o seu percurso académico, consulte informações e tenha acesso aos principais serviços universitários.',
      alt: 'Estudantes no ambiente universitário'
   },
   {
      image: images.banner2,
      title: 'O conhecimento transforma o futuro.',
      description:
         'Invista na sua formação, desenvolva novas competências e construa um futuro repleto de oportunidades.',
      alt: 'Estudantes em ambiente de aprendizagem'
   },
   {
      image: images.banner3,
      title: 'Construa o seu futuro connosco.',
      description:
         'Descubra oportunidades, explore o conhecimento e faça parte de uma comunidade académica dedicada à excelência.',
      alt: 'Paisagem verde representando crescimento e novas oportunidades'
   }
];


const pad = (n: number) => String(n).padStart(2, '0')

export function HeroSection() {
   const sectionRef = useRef<HTMLElement>(null)
   const [api, setApi] = useState<CarouselApi>()
   const [current, setCurrent] = useState(0)

   // useRef evita recriar o plugin a cada render (o que reiniciaria o embla)
   const autoplay = useRef(
      Autoplay({ delay: 5000, stopOnInteraction: false })
   )

   useEffect(() => {
      if (!api) return
      const update = () => setCurrent(api.selectedScrollSnap())
      update()
      api.on('select', update)
      return () => {
         api.off('select', update)
      }
   }, [api])

   const controlClass =
      'static h-12 w-12 translate-x-0 translate-y-0 rounded-full border-white/40 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-slate-900'

   return (
      <section
         ref={sectionRef}
         id="hero"
         className="section relative h-svh w-full overflow-hidden text-white"
      >
         <Carousel
            setApi={setApi}
            plugins={[autoplay.current]}
            opts={{ loop: true }}
            className="absolute inset-0 h-full w-full [&>div:first-child]:h-full"
         >
            {/* Slides em tela cheia */}
            <CarouselContent className="ml-0 h-full">
               {Images.map((image, index) => (
                  <CarouselItem key={index} className="h-full pl-0">
                     <img
                        src={image.image}
                        alt={image.alt}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        className={`h-full w-full object-cover transition-transform duration-6000 ease-out motion-reduce:transition-none ${index === current ? 'scale-100' : 'scale-105'
                           }`}
                     />
                  </CarouselItem>
               ))}
            </CarouselContent>

            {/* Overlay: mais escuro embaixo, onde ficam texto e controles */}
            <div
               aria-hidden
               className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,14,28,0.88),rgba(8,14,28,0.35)_55%,rgba(8,14,28,0.3))]"
            />

            {/* Conteúdo */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-8 px-6 pb-8 sm:px-12 sm:pb-12 md:flex-row md:items-end">
               <div className="max-w-2xl">
                  <h1 className="text-4xl font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                     Sua vida acadêmica, num só lugar.
                  </h1>
                  <p className="mt-5 max-w-md text-base text-white/80 sm:text-lg">
                     Matrículas, notas, horários e avisos da universidade, sempre à mão.
                  </p>
               </div>

               {/* Controles no canto inferior direito */}
               <div className="pointer-events-auto flex items-center gap-4 self-end md:self-auto">
                  <span
                     className="text-sm tabular-nums text-white/80"
                     aria-live="polite"
                  >
                     {pad(current + 1)} / {pad(Images.length)}
                  </span>
                  <div className="flex gap-2">
                     <CarouselPrevious className={controlClass} />
                     <CarouselNext className={controlClass} />
                  </div>
               </div>
            </div>
         </Carousel>
      </section>
   )
}