import { Imagem } from '@/types/global'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from 'framer-motion'
import { GatsbyImage, getImage, type ImageDataLike } from 'gatsby-plugin-image'
import React, { useRef, useState } from 'react'

export type Course = {
   name: string
   degree: string
   image: any
}

const WIDTH = 260
const HEIGHT = 180
const follow = { stiffness: 260, damping: 18, mass: 0.6 }

const byDegree = (courses: Course[]) =>
   courses.reduce<Record<string, Course[]>>((groups, course) => {
      ; (groups[course.degree] ??= []).push(course)
      return groups
   }, {})

export function CourseList({ courses }: { courses: Course[] }) {
   const box = useRef<HTMLDivElement>(null)
   const [hovered, setHovered] = useState<Course | null>(null)
   const reduce = useReducedMotion()

   const x = useMotionValue(0)
   const y = useMotionValue(0)
   const springX = useSpring(x, follow)
   const springY = useSpring(y, follow)
   const rotate = useTransform(useVelocity(springX), [-1500, 1500], [-12, 12])
   const image = hovered?.image ? getImage(hovered.image) : undefined

   // posição da imagem relativa à lista, sem sair pelos lados
   const moveTo = (clientX: number, clientY: number, instant = false) => {
      const rect = box.current?.getBoundingClientRect()
      if (!rect) return
      const left = Math.max(0, Math.min(clientX - rect.left + 24, rect.width - WIDTH))
      const top = clientY - rect.top - HEIGHT * 0.75
      x.set(left)
      y.set(top)
      if (instant) {
         springX.jump(left)
         springY.jump(top)
      }
   }

   return (
      <div ref={box} className="relative space-y-8" onPointerLeave={() => setHovered(null)}>
         {Object.entries(byDegree(courses)).map(([degree, items]) => (
            <section key={degree}>
               <h4 className="mb-2 text-lg font-semibold text-[#FFC629]">{degree}</h4>
               <ul>
                  {items.map((course) => {
                     const thumb = course.image ? getImage(course.image) : undefined
                     return (
                        <li
                           key={course.name}
                           tabIndex={0}
                           onPointerEnter={(e) => {
                              if (e.pointerType !== 'mouse') return
                              moveTo(e.clientX, e.clientY, !hovered)
                              setHovered(course)
                           }}
                           onPointerMove={(e) => e.pointerType === 'mouse' && moveTo(e.clientX, e.clientY)}
                           onFocus={(e) => {
                              if (!e.currentTarget.matches(':focus-visible')) return
                              const r = e.currentTarget.getBoundingClientRect()
                              moveTo(r.right, r.top + r.height / 2, true)
                              setHovered(course)
                           }}
                           onBlur={() => setHovered(null)}
                           className="flex cursor-default items-center justify-between gap-4 border-t border-white/20 py-3 text-xl font-medium leading-tight outline-none transition-colors hover:text-[#FFC629] focus-visible:text-[#FFC629] focus-visible:ring-2 focus-visible:ring-[#FFC629] md:text-2xl"
                        >
                           {course.name}
                           {/* sem rato não há hover: mostra uma miniatura */}
                           {thumb && (
                              <GatsbyImage
                                 image={thumb}
                                 alt=""
                                 className="h-14 w-20 shrink-0 rounded-lg [@media(hover:hover)]:hidden!"
                              />
                           )}
                        </li>
                     )
                  })}
               </ul>
            </section>
         ))}

         <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 mt-0!"
            style={{
               x: reduce ? x : springX,
               y: reduce ? y : springY,
               rotate: reduce ? 0 : rotate,
               width: WIDTH,
               height: HEIGHT,
            }}
         >
            <AnimatePresence>
               {hovered && image && (
                  <motion.div
                     key={hovered.name}
                     initial={{ opacity: 0, scale: 0.4 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.15 } }}
                     transition={{ type: 'spring', bounce: 0.55, duration: 0.6 }}
                     className="absolute inset-0 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white"
                  >
                     <GatsbyImage image={image} alt="" className="h-full w-full" />
                  </motion.div>
               )}
            </AnimatePresence>
         </motion.div>
      </div>
   )
}