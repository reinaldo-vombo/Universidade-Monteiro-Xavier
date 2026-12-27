import React from 'react'
import PageHeader from '@/components/layout/banner'
import LocationMap from '@/components/map/location-map'
import DescobreMore from '@/feature/campus/descobre-more'
import { SEO } from '@/components/seo/seo'
import { HeadFC } from 'gatsby'

export default function Location() {
   return (
      <section className="bg-white">
         <PageHeader title="Mapa do campus" />

         <div className="container py-16 md:py-24">
            <header className="mb-10 grid gap-4 md:grid-cols-2 md:items-end md:gap-16">
               <h2 className="text-4xl font-bold leading-[1.05] tracking-tight text-[#10264A] md:text-6xl">
                  O seu caminho até ao campus
               </h2>
               <p className="max-w-md text-lg leading-relaxed text-[#4A5872]">
                  Escolha de onde vai sair. O mapa traça o percurso, com a distância
                  e o tempo de viagem de carro.
               </p>
            </header>

            <LocationMap />
         </div>

         <DescobreMore />
      </section>
   )
}
export const Head: HeadFC = () => {

   return (
      <SEO
         title='Mapa do campus'
         description="Mapa do campus universitário, com percurso e tempo de viagem de carro."
         keyWords={['mapa do campus', 'localização', 'rota', 'direções', 'campus universitário']}
      />
   )
}