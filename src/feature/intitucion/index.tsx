
import React, { useRef, useState } from 'react'
import { easeInOut, motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion'
import { StaticImage } from 'gatsby-plugin-image'

const button =
   'rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#07123A] transition-colors hover:bg-[#FFC629] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFC629]'

const InstitutionSection = () => {

   const sectionRef = useRef<HTMLElement>(null)
   const videoRef = useRef<HTMLVideoElement>(null)
   const userPaused = useRef(false)
   const [playing, setPlaying] = useState(false)
   const [muted, setMuted] = useState(true)
   const reduce = useReducedMotion()

   const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
   const expand = useTransform(scrollYProgress, [0, 0.65], [0, 1], { ease: easeInOut })
   const reveal = useTransform(scrollYProgress, [0.6, 0.8], [0, 1])
   const rise = useTransform(reveal, [0, 1], [32, 0])

   const play = () => videoRef.current?.play().catch(() => { })

   const togglePlay = () => {
      const video = videoRef.current
      if (!video) return
      userPaused.current = !video.paused
      if (video.paused) play()
      else video.pause()
   }

   return (
      <section
         ref={sectionRef}
         aria-labelledby="mx-title"
         className="relative h-[280svh] bg-[#0A2A8F] font-['Bricolage_Grotesque',system-ui,sans-serif] text-white motion-reduce:h-auto"
      >
         <div className="sticky top-0 h-svh min-h-136 overflow-hidden motion-reduce:static motion-reduce:h-auto">
            <StaticImage
               src='../../images/CampusMetropolitano.png'
               alt="Campus da Metropolitano de angola"
               className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
            />

            <header className="relative px-[5%] pt-[9svh] md:px-[4%]">
               <p className="mb-6 text-lg font-medium text-[#FFC629] md:text-2xl">Universidade Monteiro Xavier</p>
               <h2
                  id="mx-title"
                  className="text-[clamp(3rem,min(14vw,18svh),12rem)] font-extrabold leading-[0.88] tracking-[-0.035em] font-stretch-80%"
               >
                  O futuro
                  <br />
                  começa aqui.
               </h2>
            </header>

            <p className="absolute bottom-[6%] left-[4%] hidden max-w-[18rem] text-xl leading-snug md:block motion-reduce:hidden">
               Continue a descer para conhecer a nossa universidade.
            </p>


            <motion.div
               style={{ '--e': reduce ? 1 : expand } as MotionStyle}
               className="absolute inset-0 bg-[#07123A] [--b:4%] [--l:5%] [--r:5%] [--t:36%] [clip-path:inset(calc(var(--t)*(1-var(--e)))_calc(var(--r)*(1-var(--e)))_calc(var(--b)*(1-var(--e)))_calc(var(--l)*(1-var(--e)))_round_calc(1.5rem*(1-var(--e))))] md:[--b:6%] md:[--l:44%] md:[--r:4%] md:[--t:54%] motion-reduce:relative motion-reduce:mt-12 motion-reduce:aspect-4/5 md:motion-reduce:aspect-video"
            >
               <motion.video
                  ref={videoRef}
                  src="/videos/immetro-intro.mp4"
                  poster="../../images/videos/immetro-intro.png"
                  muted={muted}
                  loop
                  playsInline
                  preload="metadata"
                  onViewportEnter={() => {
                     if (!reduce && !userPaused.current) play()
                  }}
                  onViewportLeave={() => videoRef.current?.pause()}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  className="h-full w-full object-cover"
               />

               <motion.div
                  style={{ opacity: reduce ? 1 : reveal }}
                  className="absolute inset-0 bg-linear-to-t from-[#07123A] via-[#07123A]/40 to-transparent"
               />

               <motion.p
                  style={{ opacity: reduce ? 1 : reveal, y: reduce ? 0 : rise }}
                  className="absolute bottom-28 left-[5%] max-w-[12ch] text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.025em] font-stretch-85% md:bottom-[9%] md:left-[4%]"
               >
                  Formamos profissionais para o futuro.
               </motion.p>

               <div className="absolute bottom-[7%] right-[8%] flex gap-2 md:bottom-[9%] md:right-[6%]">
                  <button type="button" onClick={togglePlay} className={button}>
                     {playing ? 'Pausar' : 'Reproduzir'}
                  </button>
                  <button type="button" onClick={() => setMuted((m) => !m)} className={button}>
                     {muted ? 'Ativar som' : 'Desativar som'}
                  </button>
               </div>
            </motion.div>
            {/* <ScrollExpandMedia
               mediaType="video"
               mediaSrc="../../images/videos/immetro-intro.mp4"
               posterSrc="../../images/videos/immetro-intro.png"
               bgImageSrc="/images/university-background.jpg"
               title="O futuro começa aqui"
               date="UNIVERSIDADE MONTEIRO XAVIER"
               scrollToExpand="Explore a nossa universidade"
            >
               <div className="container mx-auto py-20">
                  <h2 className="text-4xl font-bold">
                     Formamos profissionais para o futuro.
                  </h2>
               </div>
            </ScrollExpandMedia> */}
         </div>
      </section>
   )
}

export default InstitutionSection