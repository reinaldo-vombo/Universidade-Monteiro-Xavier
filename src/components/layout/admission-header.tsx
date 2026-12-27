import { Link } from 'gatsby'
import React from 'react'

type Props = {
   title: string
   description: string
   linkHref: string
   linkLabel: string
}

export function AdmissionHeader({ title, description, linkHref, linkLabel }: Props) {
   return (
      <header className="bg-[#071A3D] pb-28 text-white">
         <div className="mx-auto max-w-5xl px-5">
            <nav className="flex items-center justify-between gap-4 border-b border-white/15 py-5">
               <Link
                  to={linkHref}
                  className="rounded-md relative z-50 border ml-auto border-white/30 px-4 py-2.5 text-sm font-semibold hover:bg-white hover:text-[#071A3D] focus-visible:outline-2 focus-visible:outline-[#F2B21B]"
               >
                  {linkLabel}
               </Link>
            </nav>

            <h1 className="mt-12 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
               {title}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/75">{description}</p>
         </div>
      </header>
   )
}