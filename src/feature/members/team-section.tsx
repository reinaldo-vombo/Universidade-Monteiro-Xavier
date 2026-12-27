import { TMember } from '@/components/ui/members-orbital'
import { motion, MotionConfig } from 'framer-motion'
import { GatsbyImage, getImage, } from 'gatsby-plugin-image'
import React, { useState } from 'react'

const ease = [0.4, 0, 0.2, 1] as const
const grow = { expanded: { flexGrow: 4 }, collapsed: { flexGrow: 1 } }

export default function TeamCard({ teams }: { teams: TMember[] }) {
   const [expandedId, setExpandedId] = useState(teams[0]?.id)

   return (
      <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease }}>
         <ul className="flex h-144 flex-col gap-3 md:h-120 md:flex-row">
            {teams.map((team) => {
               const open = expandedId === team.id
               const image = team.photo ? getImage(team.photo) : undefined

               return (
                  <motion.li
                     key={team.id}
                     variants={grow}
                     initial={false}
                     animate={open ? 'expanded' : 'collapsed'}
                     style={{ flexBasis: 0 }}
                     className="relative min-h-0 min-w-0 overflow-hidden rounded-3xl bg-[#0A2A8F]"
                     onPointerEnter={(e) => e.pointerType === 'mouse' && setExpandedId(team.id)}
                  >
                     <div
                        aria-label={team.name}
                        onFocus={(e) => e.currentTarget.matches(':focus-visible') && setExpandedId(team.id)}
                        onClick={(e) => {
                           if (!open) {
                              e.preventDefault()
                              setExpandedId(team.id)
                           }
                        }}
                        className="group absolute inset-0 block text-white outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#FFC629]"
                     >
                        <div
                           style={{ viewTransitionName: `teamo-image-${team.id}` } as React.CSSProperties}
                           className="absolute inset-0"
                        >
                           {image && <GatsbyImage image={image} alt={team.name} className="h-full w-full" />}
                        </div>
                        <div
                           className={`absolute inset-0 bg-linear-to-t from-[#07123A] via-[#07123A]/50 to-[#07123A]/10 transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-70'}`}
                        />
                        <motion.span
                           animate={{ opacity: open ? 0 : 1 }}
                           className="absolute bottom-5 left-5 right-5 line-clamp-2 text-lg font-bold leading-tight md:left-1/2 md:right-auto md:max-h-[85%] md:-translate-x-1/2 md:overflow-hidden md:text-xl md:[writing-mode:vertical-rl] md:rotate-180 md:line-clamp-none"
                        >
                           {team.name}
                        </motion.span>
                        <motion.div
                           animate={{ opacity: open ? 1 : 0, y: open ? 0 : 12 }}
                           transition={{ duration: 0.4, delay: open ? 0.25 : 0 }}
                           className="absolute bottom-0 left-0 w-[min(30rem,calc(100vw-4rem))] p-6 md:p-8"
                           aria-hidden={!open}
                        >
                           <h3 className="text-3xl font-extrabold leading-[1.05] tracking-tight md:text-4xl">
                              {team.name}
                           </h3>
                           <p className="mt-3 line-clamp-3 text-base leading-relaxed text-white/85">
                              {team.department}
                           </p>

                        </motion.div>
                     </div>
                  </motion.li>
               )
            })}
         </ul>
      </MotionConfig>
   )
}