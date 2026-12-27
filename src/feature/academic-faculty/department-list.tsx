import React, { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { GatsbyImage, getImage, type ImageDataLike } from 'gatsby-plugin-image'
import { CourseList, type Course } from './course-list'
import { Imagem } from '@/types/global'

export type Department = {
   slug: string
   acronym: string
   title: string
   description: string
   html: string
   image: any
   courses: Course[]
}

const spring = { type: 'spring', bounce: 0.12, duration: 0.55 } as const
const focus = 'outline-none focus-visible:ring-4 focus-visible:ring-[#FFC629]'

const countLabel = (n: number) => `${n} ${n === 1 ? 'curso' : 'cursos'}`

// imagem com a sigla por cima; sem imagem fica o fundo azul-escuro
function Cover({ department, className }: { department: Department; className: string }) {
   const image = department.image ? getImage(department.image) : undefined

   return (
      <motion.span
         layoutId={`cover-${department.slug}`}
         style={{ borderRadius: 18 }}
         className={`relative block overflow-hidden bg-[#07123A] ${className}`}
      >
         {image && (
            <span className="absolute inset-0">
               <GatsbyImage image={image} alt="" className="h-full w-full" />
            </span>
         )}
         <span className="absolute inset-0 bg-linear-to-t from-[#07123A]/90 to-transparent" />
         <motion.span
            layout="position"
            className="absolute bottom-[8%] left-5 font-extrabold leading-none tracking-[-0.03em] text-white font-stretch-75%"
         >
            {department.acronym}
         </motion.span>
      </motion.span>
   )
}

export function DepartmentList({ departments }: { departments: Department[] }) {
   const [activeSlug, setActiveSlug] = useState<string | null>(null)
   const [lastSlug, setLastSlug] = useState<string | null>(null)
   const active = departments.find((d) => d.slug === activeSlug)

   const open = (slug: string) => {
      setLastSlug(slug)
      setActiveSlug(slug)
   }
   const close = () => setActiveSlug(null)

   return (
      <MotionConfig reducedMotion="user" transition={spring}>
         {active ? (
            <motion.article
               key={active.slug}
               layoutId={`shell-${active.slug}`}
               onKeyDown={(e) => e.key === 'Escape' && close()}
               style={{ borderRadius: 28 }}
               className="bg-[#0A2A8F] p-4 text-white md:p-8"
            >
               <div className="relative">
                  <Cover
                     department={active}
                     className="aspect-4/3 w-full text-[clamp(4rem,14vw,10rem)] md:aspect-21/9"
                  />
                  <button
                     type="button"
                     autoFocus
                     onClick={close}
                     className={`absolute right-3 top-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#07123A] hover:bg-[#FFC629] ${focus}`}
                  >
                     Voltar
                  </button>
               </div>

               <motion.h3
                  layout="position"
                  layoutId={`title-${active.slug}`}
                  className="mt-8 max-w-[24ch] text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl"
               >
                  {active.title}
               </motion.h3>

               <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                  className="mt-10 grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16"
               >
                  <div className="max-w-prose text-lg leading-relaxed text-white/85">
                     <p>{active.description}</p>
                     <div className="mt-4 [&>p+p]:mt-4" dangerouslySetInnerHTML={{ __html: active.html }} />
                  </div>

                  <CourseList courses={active.courses} />
               </motion.div>
            </motion.article>
         ) : (
            <ul className="space-y-3">
               {departments.map((d) => (
                  <li key={d.slug}>
                     <motion.button
                        type="button"
                        layoutId={`shell-${d.slug}`}
                        autoFocus={d.slug === lastSlug}
                        onClick={() => open(d.slug)}
                        style={{ borderRadius: 28 }}
                        className={`grid w-full cursor-pointer gap-4 bg-white p-4 text-left text-[#07123A] transition-colors hover:bg-[#FFC629] md:grid-cols-[18rem_1fr_auto] md:items-center md:gap-8 md:pr-10 ${focus}`}
                     >
                        <Cover department={d} className="h-44 w-full text-6xl md:h-40" />
                        <motion.span
                           layout="position"
                           layoutId={`title-${d.slug}`}
                           className="block max-w-[26ch] text-xl font-bold leading-tight md:text-2xl"
                        >
                           {d.title}
                        </motion.span>
                        <span className="text-sm font-semibold">{countLabel(d.courses.length)}</span>
                     </motion.button>
                  </li>
               ))}
            </ul>
         )}
      </MotionConfig>
   )
}