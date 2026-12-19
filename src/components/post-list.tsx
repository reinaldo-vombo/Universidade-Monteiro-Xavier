import { motion, MotionConfig } from 'framer-motion'
import React, { useState } from 'react'

export type Department = {
   slug: string
   acronym: string
   title: string
   description: string
   html: string
   courses: { name: string; degree: string }[]
}

const spring = { type: 'spring', bounce: 0.12, duration: 0.55 } as const
const focus = 'outline-none focus-visible:ring-4 focus-visible:ring-[#FFC629]'
const acronymStyle = 'w-fit font-extrabold leading-none tracking-[-0.03em] [font-stretch:75%]'

const countLabel = (n: number) => `${n} ${n === 1 ? 'curso' : 'cursos'}`

const byDegree = (courses: Department['courses']) =>
   courses.reduce<Record<string, string[]>>((groups, { degree, name }) => {
      ; (groups[degree] ??= []).push(name)
      return groups
   }, {})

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
               className="bg-[#0A2A8F] p-6 text-white md:p-12"
            >
               <div className="flex items-start justify-between gap-4">
                  <motion.p
                     layoutId={`acronym-${active.slug}`}
                     className={`${acronymStyle} text-[clamp(4.5rem,18vw,13rem)] text-[#FFC629]`}
                  >
                     {active.acronym}
                  </motion.p>
                  <button
                     type="button"
                     autoFocus
                     onClick={close}
                     className={`shrink-0 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#07123A] hover:bg-[#FFC629] ${focus}`}
                  >
                     Voltar
                  </button>
               </div>

               <motion.h3
                  layout="position"
                  layoutId={`title-${active.slug}`}
                  className="mt-6 max-w-[20ch] text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl"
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

                  <div className="space-y-8">
                     {Object.entries(byDegree(active.courses)).map(([degree, names]) => (
                        <section key={degree}>
                           <h4 className="mb-2 text-lg font-semibold text-[#FFC629]">{degree}</h4>
                           <ul>
                              {names.map((name) => (
                                 <li
                                    key={name}
                                    className="border-t border-white/20 py-3 text-xl font-medium leading-tight md:text-2xl"
                                 >
                                    {name}
                                 </li>
                              ))}
                           </ul>
                        </section>
                     ))}
                  </div>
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
                        className={`grid w-full cursor-pointer gap-4 bg-white p-6 text-left text-[#07123A] transition-colors hover:bg-[#FFC629] md:grid-cols-[minmax(16rem,max-content)_1fr_auto] md:items-center md:gap-8 md:px-10 md:py-8 ${focus}`}
                     >
                        <motion.span
                           layoutId={`acronym-${d.slug}`}
                           className={`${acronymStyle} block text-7xl text-[#0A2A8F] md:text-8xl`}
                        >
                           {d.acronym}
                        </motion.span>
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