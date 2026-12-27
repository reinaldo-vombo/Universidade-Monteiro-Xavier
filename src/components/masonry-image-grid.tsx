import React, { useRef } from "react"
import { motion, MotionConfig } from "framer-motion"
import { GatsbyImage, getImage, ImageDataLike } from "gatsby-plugin-image"

export interface GalleryImage {
   id: string | number
   alt: string
   image: ImageDataLike
}

interface MasonryGalleryProps {
   images: GalleryImage[]
   title?: string
   /** Altura total do componente. O scroll acontece lá dentro. */
   height?: string
}

export default function MasonryGallery({
   images,
   title = "Galeria",
   height = "40rem",
}: MasonryGalleryProps) {

   const scrollRef = useRef<HTMLDivElement>(null)

   return (
      <MotionConfig reducedMotion="user">
         <section
            style={{ height }}
            className="flex flex-col overflow-hidden rounded-2xl bg-neutral-950 text-neutral-100"
         >
            <header className="flex items-baseline justify-between border-b border-white/10 px-5 py-4">
               <h2 className="font-serif text-2xl italic tracking-tight">{title}</h2>
               <span className="font-mono text-xs tabular-nums text-neutral-400">
                  {images.length} fotos
               </span>
            </header>

            {/* min-h-0 é o que permite o scroll dentro do flex */}
            <div className="relative min-h-0 flex-1">
               <div
                  ref={scrollRef}
                  tabIndex={0}
                  role="region"
                  aria-label={title}
                  className="h-full overflow-y-auto overscroll-contain p-3 [scrollbar-color:#525252_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber-300"
               >
                  {/* As colunas ficam num elemento interno, não no que faz scroll */}
                  <div className="columns-2 gap-2 sm:columns-[15rem] [@media(hover:hover)]:[&:has(figure:hover)>figure:not(:hover)]:blur-[3px]">
                     {images.map((item, index) => {
                        const image = getImage(item.image)
                        if (!image) return null

                        return (
                           <motion.figure
                              key={item.id}
                              initial={{ opacity: 0, y: 24 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, root: scrollRef }}
                              transition={{ duration: 0.4, delay: (index % 4) * 0.07 }}
                              className="group relative isolate mb-2 break-inside-avoid overflow-hidden rounded-md transition-[filter] duration-300"
                           >
                              <GatsbyImage
                                 image={image}
                                 alt={item.alt}
                                 className="block w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                              />
                              <figcaption
                                 aria-hidden="true"
                                 className="absolute bottom-2 left-2 rounded-sm bg-neutral-950/80 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-amber-300 transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
                              >
                                 {String(index + 1).padStart(2, "0")}
                              </figcaption>
                           </motion.figure>
                        )
                     })}
                  </div>
               </div>

               {/* Esbatimento que indica que há mais conteúdo abaixo */}
               <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-neutral-950 to-transparent" />
            </div>
         </section>
      </MotionConfig>
   )
}