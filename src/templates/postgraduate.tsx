import React from 'react'
import ComingSoonPage from '@/components/shared/comback-son'
import { HeadFC } from 'gatsby'
import { SEO } from '@/components/seo/seo'

export default function postgraduate() {
   return (
      <section>
         <ComingSoonPage />
      </section>
   )
}
export const Head: HeadFC = () => (
   <SEO
      title="Pos-graduação"
      description="Conheça os cursos de graduação do IMETRO. Explore a nossa oferta formativa em diferentes áreas do conhecimento e descubra oportunidades para construir o seu futuro académico e profissional."
      keyWords={[
         "IMETRO",
         "graduação em Angola",
         "cursos superiores em Angola",
         "cursos de licenciatura",
         "bacharelato",
         "ensino superior em Angola",
         "formação académica",
         "cursos universitários",
         "Universidade IMETRO",
      ]}
   />
)