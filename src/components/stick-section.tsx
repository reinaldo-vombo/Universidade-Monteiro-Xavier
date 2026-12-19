import {
   AnimatePresence,
   motion,
   useMotionValueEvent,
   useReducedMotion,
   useScroll,
} from 'framer-motion';
import { GatsbyImage, IGatsbyImageData } from 'gatsby-plugin-image';
import React, { useRef, useState } from 'react';

type TProduct = {
   id: string;
   image: IGatsbyImageData;
   title: string;
   subTitle?: string;
   description: string;
};

type TProps = {
   data: TProduct[];
};

type TBezier = [number, number, number, number];

const EASE_OUT: TBezier = [0.22, 1, 0.36, 1];
const EASE_IN: TBezier = [0.64, 0, 0.78, 0];
const EASE_IN_OUT: TBezier = [0.65, 0, 0.35, 1];

// Imagens empilhadas: a seguinte "sobe" por cima da anterior (e desce ao voltar atrás)
const ImageStack = ({ data, active }: TProps & { active: number }) => {
   const reduce = useReducedMotion();

   return (
      <>
         {data.map((product, i) => (
            <motion.div
               key={product.id}
               className="absolute inset-0"
               initial={false}
               animate={{ clipPath: i <= active ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
               transition={{ duration: reduce ? 0 : 0.7, ease: EASE_IN_OUT }}
            >
               <motion.div
                  className="h-full w-full"
                  initial={false}
                  animate={{ scale: reduce || i === active ? 1 : 1.12 }}
                  transition={{ duration: reduce ? 0 : 1, ease: EASE_OUT }}
               >
                  <GatsbyImage
                     image={product.image}
                     alt={i === active ? product.title : ''}
                     loading={i === 0 ? 'eager' : 'lazy'}
                     className="h-full w-full"
                  />
               </motion.div>
            </motion.div>
         ))}
      </>
   );
};

// O texto sai por completo antes de o seguinte entrar, linha a linha
const Copy = ({ product, delay }: { product: TProduct; delay: number }) => {
   const reduce = useReducedMotion();
   const y = reduce ? 0 : 24;

   const group = {
      hidden: {},
      show: { transition: { delayChildren: reduce ? 0 : delay, staggerChildren: reduce ? 0 : 0.07 } },
      exit: { opacity: 0, y: -y / 2, transition: { duration: 0.2, ease: EASE_IN } },
   };
   const line = {
      hidden: { opacity: 0, y },
      show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
   };

   return (
      <motion.div variants={group} className='text-white' initial="hidden" animate="show" exit="exit">
         <motion.p variants={line} className="mb-3 text-sm uppercase tracking-[0.2em] opacity-60">
            {product.subTitle}
         </motion.p>
         <motion.h2 variants={line} className="mb-5 text-4xl font-bold leading-[1.05] lg:text-6xl">
            {product.title}
         </motion.h2>
         <motion.p variants={line} className="line-clamp-6 max-w-md text-base leading-relaxed lg:text-lg">
            {product.description}
         </motion.p>
      </motion.div>
   );
};

const StickSection = ({ data }: TProps) => {

   const containerRef = useRef<HTMLElement | null>(null);
   const [active, setActive] = useState(0);
   const reduce = useReducedMotion();
   const total = data.length;

   const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ['start start', 'end end'],
   });

   // O scroll só escolhe a secção; a animação corre ao seu próprio ritmo
   useMotionValueEvent(scrollYProgress, 'change', (value) => {
      setActive(Math.max(0, Math.min(total - 1, Math.floor(value * total))));
   });

   const product = data[active];
   const imageOnRight = active % 2 === 0;
   const number = String(active + 1).padStart(2, '0');

   return (
      <section ref={containerRef} className="relative" style={{ height: `${total * 100}vh` }}>
         <div className="sticky top-0 h-screen overflow-hidden">
            {product && (
               <>
                  {/* DESKTOP */}
                  <div className="relative mx-auto hidden h-full w-[88%] md:block">
                     {/* Uma única moldura que viaja de um lado para o outro */}
                     <motion.div
                        className="absolute left-0 top-[12%] h-[76%] w-1/2 px-4"
                        initial={false}
                        animate={{ x: imageOnRight ? '100%' : '0%' }}
                        transition={{
                           duration: reduce ? 0 : 0.65,
                           delay: reduce ? 0 : 0.15,
                           ease: EASE_IN_OUT,
                        }}
                     >
                        <div className="relative h-full overflow-hidden rounded-2xl shadow-xl">
                           <ImageStack data={data} active={active} />
                        </div>
                     </motion.div>

                     <AnimatePresence mode="wait" initial={false}>
                        <div
                           key={product.id}
                           className={`absolute top-0 flex h-full w-1/2 flex-col justify-center px-8 ${imageOnRight ? 'left-0' : 'left-1/2'
                              }`}
                        >
                           <Copy product={product} delay={0.35} />
                        </div>
                     </AnimatePresence>
                  </div>

                  {/* MOBILE */}
                  <div className="relative h-full w-full md:hidden">
                     <ImageStack data={data} active={active} />
                     <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/10" />
                     <div className="absolute inset-x-0 bottom-0 px-6 pb-16 text-white">
                        <AnimatePresence mode="wait" initial={false}>
                           <Copy key={product.id} product={product} delay={0.1} />
                        </AnimatePresence>
                     </div>
                  </div>

                  {/* PROGRESSO */}
                  <div className="absolute inset-x-6 bottom-6 flex items-center gap-4 text-xs tabular-nums text-white md:inset-x-[6%] md:text-current">
                     <span>{number}</span>
                     <div className="relative h-px flex-1">
                        <div className="absolute inset-0 bg-current opacity-20" />
                        <motion.div
                           className="absolute inset-0 origin-left bg-current"
                           style={{ scaleX: scrollYProgress }}
                        />
                     </div>
                     <span className="opacity-60">{String(total).padStart(2, '0')}</span>
                  </div>
               </>
            )}
         </div>
      </section>
   );
};

export default StickSection;