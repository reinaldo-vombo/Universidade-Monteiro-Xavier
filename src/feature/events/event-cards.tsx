import { motion, MotionConfig } from 'framer-motion'
import { Link } from 'gatsby'
import { GatsbyImage, getImage, type ImageDataLike } from 'gatsby-plugin-image'
import React, { useState } from 'react'

export type EventCard = {
   id: string
   title: string
   slug: string
   description: string
   thumbnail?: ImageDataLike | null
}

const ease = [0.4, 0, 0.2, 1] as const
const grow = { expanded: { flexGrow: 4 }, collapsed: { flexGrow: 1 } }

export default function EventCards({ events }: { events: EventCard[] }) {
   const [expandedId, setExpandedId] = useState(events[0]?.id)

   return (
      <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease }}>
         <ul className="flex h-144 flex-col gap-3 md:h-120 md:flex-row">
            {events.map((event) => {
               const open = expandedId === event.id
               const image = event.thumbnail ? getImage(event.thumbnail) : undefined

               return (
                  <motion.li
                     key={event.id}
                     variants={grow}
                     initial={false}
                     animate={open ? 'expanded' : 'collapsed'}
                     style={{ flexBasis: 0 }}
                     className="relative min-h-0 min-w-0 overflow-hidden rounded-3xl bg-[#0A2A8F]"
                     onPointerEnter={(e) => e.pointerType === 'mouse' && setExpandedId(event.id)}
                  >
                     <Link
                        to={`/evento/${event.slug}`}
                        aria-label={event.title}
                        onFocus={(e) => e.currentTarget.matches(':focus-visible') && setExpandedId(event.id)}
                        onClick={(e) => {
                           // em ecrãs tácteis o primeiro toque abre o cartão, o segundo abre o evento
                           if (!open) {
                              e.preventDefault()
                              setExpandedId(event.id)
                           }
                        }}
                        className="group absolute inset-0 block text-white outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#FFC629]"
                     >
                        <div
                           style={{ viewTransitionName: `evento-image-${event.id}` } as React.CSSProperties}
                           className="absolute inset-0"
                        >
                           {image && <GatsbyImage image={image} alt={event.title} className="h-full w-full" />}
                        </div>
                        <div
                           className={`absolute inset-0 bg-linear-to-t from-[#07123A] via-[#07123A]/50 to-[#07123A]/10 transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-70'}`}
                        />

                        {/* cartão fechado: só o título */}
                        <motion.span
                           animate={{ opacity: open ? 0 : 1 }}
                           className="absolute bottom-5 left-5 right-5 line-clamp-2 text-lg font-bold leading-tight md:left-1/2 md:right-auto md:max-h-[85%] md:-translate-x-1/2 md:overflow-hidden md:text-xl md:[writing-mode:vertical-rl] md:rotate-180 md:line-clamp-none"
                        >
                           {event.title}
                        </motion.span>

                        {/* cartão aberto: largura fixa para o texto não reflow durante a animação */}
                        <motion.div
                           animate={{ opacity: open ? 1 : 0, y: open ? 0 : 12 }}
                           transition={{ duration: 0.4, delay: open ? 0.25 : 0 }}
                           className="absolute bottom-0 left-0 w-[min(30rem,calc(100vw-4rem))] p-6 md:p-8"
                           aria-hidden={!open}
                        >
                           <h3 className="text-3xl font-extrabold leading-[1.05] tracking-tight md:text-4xl">
                              {event.title}
                           </h3>
                           <p className="mt-3 line-clamp-3 text-base leading-relaxed text-white/85">
                              {event.description}
                           </p>
                           <span className="mt-5 inline-block border-b-2 border-[#FFC629] pb-0.5 text-sm font-semibold group-hover:text-[#FFC629]">
                              Ler sobre o evento
                           </span>
                        </motion.div>
                     </Link>
                  </motion.li>
               )
            })}
         </ul>
      </MotionConfig>
   )
}