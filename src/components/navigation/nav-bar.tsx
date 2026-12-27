// components/Navbar.tsx
import React from 'react'
import { StaticImage } from 'gatsby-plugin-image'
import { Link } from 'gatsby'

const paths = [
   'candidatura/inscricao-exames-de-acesso/',
   '/candidatura/lista-de-resultados',
   '/candidatura/resultado',
]

export default function Navbar({ location }: { location?: string }) {
   const isExamePage = paths.some((path) => location?.includes(path))
   const href = isExamePage ? '/candidatura/inscricao-exames-de-acesso/' : '/'

   return (
      <header className="fixed hidden top-0 left-0 right-0 z-50 h-20 md:flex items-center px-6 md:px-12">
         <div className="flex-1">
            <Link to={href}>
               {isExamePage ? (
                  <StaticImage
                     src="../../images/imetro-header-logo.svg"
                     width={290} height={100}
                     alt="Secretaria pay logo"
                     className=""
                  />
               ) : (
                  <StaticImage
                     src="../../images/imetro.png"
                     width={50}
                     height={50}
                     alt="Logotipo do imetro"
                     className="h-10 w-auto"
                  />
               )}
            </Link>
         </div>

      </header>
   )
}