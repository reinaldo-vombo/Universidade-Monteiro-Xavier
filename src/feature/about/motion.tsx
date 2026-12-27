import React, { useEffect, useRef } from "react"
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { GatsbyImage, getImage, ImageDataLike } from "gatsby-plugin-image"

export const ease = [0.22, 1, 0.36, 1] as const
const fill = { height: "100%", width: "100%" } as const
type RevealProps = {
   children: React.ReactNode
   delay?: number
   y?: number
   className?: string
}

/** Fade + subtle rise when entering the viewport */
export const Reveal = ({ children, delay = 0, y = 28, className }: RevealProps) => {
   const reduce = useReducedMotion()
   return (
      <motion.div
         className={className}
         initial={reduce ? false : { opacity: 0, y }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, margin: "-80px" }}
         transition={{ duration: 0.8, delay, ease }}
      >
         {children}
      </motion.div>
   )
}

/** Staggered children */
export const Stagger = ({ children, className, gap = 0.12 }: { children: React.ReactNode; className?: string; gap?: number }) => (
   <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
   >
      {children}
   </motion.div>
)

export const StaggerItem = ({ children, className }: { children: React.ReactNode; className?: string }) => (
   <motion.div
      className={className}
      variants={{
         hidden: { opacity: 0, y: 24 },
         show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
      }}
   >
      {children}
   </motion.div>
)

/** Image curtain reveal + inner scale settle */
export const ImageReveal = ({
   image,
   alt = "",
   className = "",
   delay = 0,
}: {
   image: ImageDataLike
   alt?: string
   className?: string
   delay?: number
}) => {
   const reduce = useReducedMotion()
   const data = getImage(image)
   if (!data) return null

   return (
      <motion.div
         className={`overflow-hidden ${className}`}
         initial={reduce ? false : { clipPath: "inset(12% 0% 0% 0% round 28px)", opacity: 0 }}
         whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
         viewport={{ once: true, margin: "-60px" }}
         transition={{ duration: 1.1, delay, ease }}
      >
         <motion.div
            className="h-full w-full"
            initial={reduce ? false : { scale: 1.18 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay, ease }}
         >
            <GatsbyImage image={data} alt={alt} objectFit="cover" style={fill} />
         </motion.div>
      </motion.div>
   )
}

export const ParallaxImage = ({
   image,
   alt = "",
   className = "",
}: {
   image: ImageDataLike
   alt?: string
   className?: string
}) => {
   const ref = useRef<HTMLDivElement>(null)
   const reduce = useReducedMotion()
   const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
   const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"])
   const data = getImage(image)
   if (!data) return null

   return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
         <motion.div style={{ y, scale: 1.18 }} className="h-full w-full">
            <GatsbyImage image={data} alt={alt} objectFit="cover" loading="eager" style={fill} />
         </motion.div>
      </div>
   )
}

/** Number count-up when visible */
export const CountUp = ({ from = 0, to, suffix = "" }: { from?: number; to: number; suffix?: string }) => {
   const ref = useRef<HTMLSpanElement>(null)
   const inView = useInView(ref, { once: true, margin: "-60px" })
   const reduce = useReducedMotion()

   useEffect(() => {
      if (!inView || !ref.current) return
      const node = ref.current
      if (reduce) {
         node.textContent = `${to.toLocaleString("en-US")}${suffix}`
         return
      }
      const controls = animate(from, to, {
         duration: 2,
         ease,
         onUpdate: v => (node.textContent = `${Math.round(v).toLocaleString("en-US")}${suffix}`),
      })
      return () => controls.stop()
   }, [inView, from, to, suffix, reduce])

   return <span ref={ref}>{`${from}${suffix}`}</span>
}