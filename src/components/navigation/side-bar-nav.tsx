import React, { useRef, useState } from "react"
import { Link } from "gatsby"
import {
   AnimatePresence,
   motion,
   useMotionValue,
   useReducedMotion,
   useSpring,
   useTransform,
   type MotionValue,
} from "framer-motion"
import { NAV_CATEGORIES } from "@/constants/navigation"

const RADIUS = 44
const TRACK = 68

const SIZES = {
   category: { base: 36, max: TRACK, thickness: 4, row: "h-6" },
   link: { base: 14, max: 40, thickness: 2, row: "h-4" },
}

type Preview = { key: string; eyebrow: string; title: string; path: string; y: number }

type DashProps = {
   variant: keyof typeof SIZES
   to: string
   label: string
   current: boolean
   highlighted: boolean
   side: "left" | "right"
   mouseY: MotionValue<number>
   onPreview: (node: HTMLElement) => void
}

function Dash({
   variant, to, label, current, highlighted, side, mouseY, onPreview,
}: DashProps) {
   const ref = useRef<HTMLSpanElement>(null)
   const reduceMotion = useReducedMotion()
   const size = SIZES[variant]

   const target = useTransform(mouseY, (y) => {
      const rect = ref.current?.getBoundingClientRect()
      const distance = rect ? Math.abs(y - (rect.top + rect.height / 2)) : Infinity
      const proximity = Math.max(0, 1 - distance / RADIUS)
      return (size.base + (size.max - size.base) * proximity) / TRACK
   })
   const spring = useSpring(target, { stiffness: 320, damping: 34, mass: 0.7 })

   const color = current
      ? "bg-primary"
      : highlighted
         ? "bg-foreground"
         : variant === "category"
            ? "bg-foreground/50"
            : "bg-foreground/25"

   const indent = variant === "link" ? (side === "left" ? "pl-3" : "pr-3") : ""

   return (
      <Link
         to={to}
         aria-label={label}
         aria-current={current ? "page" : undefined}
         className={`flex w-24 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring ${size.row} ${indent} ${side === "right" ? "justify-end" : "justify-start"}`}
         onPointerEnter={(e) => onPreview(e.currentTarget)}
         onFocus={(e) => onPreview(e.currentTarget)}
      >
         <motion.span
            ref={ref}
            aria-hidden
            className={`block shrink-0 rounded-full transition-colors duration-150 ${color}`}
            style={{
               width: TRACK,
               height: size.thickness,
               scaleX: reduceMotion ? target : spring,
               transformOrigin: side,
            }}
         />
      </Link>
   )
}

type Props = {
   currentPath: string
   side?: "left" | "right"
   className?: string
}

export default function ProximitySidebar({
   currentPath,
   side = "left",
   className = "",
}: Props) {
   const mouseY = useMotionValue(Infinity)
   const reduceMotion = useReducedMotion()
   const [preview, setPreview] = useState<Preview | null>(null)

   const path = currentPath.replace(/(.)\/$/, "$1")

   // a rota mais específica ganha
   const activeHref = NAV_CATEGORIES
      .flatMap((c) => [c.href, ...c.links.map((l) => l.href)])
      .filter((h): h is string => !!h && (path === h || path.startsWith(`${h}/`)))
      .sort((a, b) => b.length - a.length)[0]

   const show = (node: HTMLElement, data: Omit<Preview, "y">) =>
      setPreview({ ...data, y: node.offsetTop + node.offsetHeight / 2 })

   const close = () => {
      mouseY.set(Infinity)
      setPreview(null)
   }

   const offset = side === "left" ? -8 : 8

   return (
      <nav
         aria-label="Navegação do site"
         className={`pointer-events-none fixed inset-y-0 z-40 hidden items-center md:flex ${side === "left" ? "left-0" : "right-0"} ${className}`}
      >
         <ul
            className={`pointer-events-auto relative mx-6 flex flex-col gap-3 ${side === "right" ? "items-end" : "items-start"}`}
            onPointerMove={(e) => mouseY.set(e.clientY)}
            onPointerLeave={close}
            onBlur={(e) => {
               if (!e.currentTarget.contains(e.relatedTarget)) close()
            }}
            onKeyDown={(e) => e.key === "Escape" && close()}
         >
            {NAV_CATEGORIES.map((category) => {
               const href = category.href ?? category.links[0].href
               const containsActive =
                  category.href === activeHref ||
                  category.links.some((l) => l.href === activeHref)

               return (
                  <li key={category.id}>
                     <Dash
                        variant="category"
                        to={href}
                        label={category.label}
                        current={!!category.href && category.href === activeHref}
                        highlighted={containsActive || preview?.key === category.id}
                        side={side}
                        mouseY={mouseY}
                        onPreview={(node) =>
                           show(node, {
                              key: category.id,
                              eyebrow: "Categoria",
                              title: category.label,
                              path: href,
                           })
                        }
                     />
                     <ul>
                        {category.links.map((link) => (
                           <li key={link.id}>
                              <Dash
                                 variant="link"
                                 to={link.href}
                                 label={link.label}
                                 current={link.href === activeHref}
                                 highlighted={preview?.key === link.id}
                                 side={side}
                                 mouseY={mouseY}
                                 onPreview={(node) =>
                                    show(node, {
                                       key: link.id,
                                       eyebrow: category.label,
                                       title: link.label,
                                       path: link.href,
                                    })
                                 }
                              />
                           </li>
                        ))}
                     </ul>
                  </li>
               )
            })}

            <AnimatePresence>
               {preview && (
                  <motion.li
                     aria-hidden
                     className={`pointer-events-none absolute top-0 ${side === "left" ? "left-full ml-1" : "right-full mr-1"}`}
                     initial={{ opacity: 0, x: offset, y: preview.y }}
                     animate={{ opacity: 1, x: 0, y: preview.y }}
                     exit={{ opacity: 0, x: offset }}
                     transition={
                        reduceMotion
                           ? { duration: 0 }
                           : { type: "spring", stiffness: 500, damping: 40 }
                     }
                  >
                     <div
                        className={`w-max max-w-64 -translate-y-1/2 border-primary bg-popover px-4 py-2.5 text-popover-foreground shadow-lg ${side === "left" ? "rounded-r-lg border-l-4" : "rounded-l-lg border-r-4 text-right"}`}
                     >
                        <p className="text-xs text-muted-foreground">{preview.eyebrow}</p>
                        <p className="font-serif text-lg leading-tight">{preview.title}</p>
                        <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                           {preview.path}
                        </p>
                     </div>
                  </motion.li>
               )}
            </AnimatePresence>
         </ul>
      </nav>
   )
}