import React from 'react'
import * as Dialog from "@radix-ui/react-dialog";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import type { HTMLMotionProps, MotionProps, Transition, Variants } from "framer-motion";
import { X } from "lucide-react";
import { motionTokens } from '../../lib/helpers/motion-tokens';

export interface CardProps extends HTMLAttributes<HTMLElement> {
   title: string;
   description?: string;
   media?: ReactNode;
   action?: ReactNode;
   /** Pequeno visual no rodapé, por exemplo o avatar do dono. */
   avatar?: ReactNode;
   /** A quem pertence o card, por exemplo o nome do dono. */
   meta?: ReactNode;
   /** Estado curto por baixo do meta, ex.: "Updated 2 hours ago". As palavras novas sobem e são anunciadas. */
   status?: string;
   /** Conteúdo do quick look. Se existir, o card inteiro abre e cresce; Escape ou o botão fechar fazem o caminho inverso. */
   details?: ReactNode;
   open?: boolean;
   defaultOpen?: boolean;
   onOpenChange?: (open: boolean) => void;
}

/* ------------------------------------------------------------------ */
/* Classes Tailwind (substituem o card.module.css)                     */
/* ------------------------------------------------------------------ */
const s = {
   card: [
      "relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm",
      "transition-shadow [--radius-surface:1.5rem]",
      "data-[hover]:shadow-md",
      "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500",
      "dark:border-neutral-800 dark:bg-neutral-900",
   ].join(" "),

   // O quick look: centrado com inset-0 + m-auto (sem transform, para não
   // entrar em conflito com a animação de layout do Motion). Ao fechar,
   // data-returning leva-o para a caixa do card através das variáveis --landing-*.
   panel: [
      "fixed inset-0 z-50 m-auto h-fit max-h-[90vh] w-[min(92vw,40rem)]",
      "overflow-y-auto overflow-x-hidden rounded-3xl bg-white shadow-2xl outline-none",
      "dark:bg-neutral-900",
      "data-[returning]:pointer-events-none data-[returning]:inset-auto data-[returning]:m-0",
      "data-[returning]:max-h-none data-[returning]:overflow-hidden",
      "data-[returning]:top-[var(--landing-top)] data-[returning]:left-[var(--landing-left)]",
      "data-[returning]:h-[var(--landing-height)] data-[returning]:w-[var(--landing-width)]",
   ].join(" "),

   overlay: "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm",

   media: "relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800",
   zoom: "size-full [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover",

   content: "flex flex-col gap-2",
   title: "font-semibold tracking-tight text-neutral-900 dark:text-neutral-50",
   // O botão estica-se sobre o card todo, por isso clicar em qualquer sítio abre o quick look
   trigger: "cursor-pointer text-left outline-none after:absolute after:inset-0",
   description: "text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",

   footer: "mt-3 flex items-center justify-between gap-3",
   byline: "flex min-w-0 items-center gap-2",
   avatar: "size-8 shrink-0 overflow-hidden rounded-full [&>img]:size-full [&>img]:object-cover",
   bylineText: "flex min-w-0 flex-col leading-tight",
   meta: "truncate text-sm font-medium text-neutral-900 dark:text-neutral-100",
   status: "text-xs text-neutral-500 dark:text-neutral-400",
   roll: "relative -my-0.5 block overflow-hidden py-0.5",
   line: "block whitespace-nowrap",
   word: "inline-block whitespace-pre",
   action: "relative z-10 shrink-0", // acima do botão esticado, para continuar clicável

   closeSlot: "absolute right-3 top-3 z-10",
   close: [
      "grid size-8 place-items-center rounded-full bg-white/80 text-neutral-700 shadow-sm backdrop-blur",
      "transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500",
      "dark:bg-neutral-900/80 dark:text-neutral-200 dark:hover:bg-neutral-900",
   ].join(" "),

   details: "mt-4 border-t border-neutral-200 pt-4 text-sm text-neutral-700 dark:border-neutral-800 dark:text-neutral-300",
};

/* ------------------------------------------------------------------ */
/* Movimento                                                           */
/* ------------------------------------------------------------------ */
type Side = "card" | "panel";
type Geometry = { card?: number; panel?: number; measure?: number };
type Landing = { top: number; left: number; width: number; height: number };

const { blur, duration, ease, spring, stagger } = motionTokens;
const grow: Transition = { ...spring.smooth, visualDuration: 0.3 };
const settle: Transition = { ...spring.smooth, visualDuration: 0.26 };
const RETURN_MS = 300;
const fade: Transition = { duration: duration.instant };
const ZOOM = 1.04;
const zoomIn: Transition = { duration: duration.considered * 2, ease: [...ease.standard] };
const zoomOut: Transition = { duration: duration.considered, ease: [...ease.standard] };
const reveal: Transition = { delay: duration.instant, duration: duration.standard, ease: [...ease.enter] };
const closeIn: Transition = { delay: duration.instant, duration: duration.fast, ease: [...ease.enter] };

const lineMotion: Variants = {
   enter: {},
   center: {},
   exit: {
      opacity: 0,
      y: "-.3em",
      filter: `blur(${blur.subtle}px)`,
      transition: { duration: duration.fast, ease: [...ease.standard] },
   },
};
const wordMotion: Variants = {
   enter: { opacity: 0, y: ".3em", filter: `blur(${blur.soft}px)` },
   center: (order: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: duration.standard, ease: [...ease.enter], delay: order * stagger.word },
   }),
};

function Status({ text, reduced }: { text: string; reduced: boolean }) {
   return (
      <span className={s.status} role="status">
         <span className="sr-only">{text}</span>
         <span className={s.roll} aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
               <motion.span
                  key={text}
                  className={s.line}
                  variants={lineMotion}
                  initial={reduced ? false : "enter"}
                  animate="center"
                  exit={reduced ? undefined : "exit"}
               >
                  {text.split(/(\s+)/).map((part, index) => (
                     <motion.span key={index} className={s.word} custom={index / 2} variants={wordMotion}>
                        {part}
                     </motion.span>
                  ))}
               </motion.span>
            </AnimatePresence>
         </span>
      </span>
   );
}

/** O Motion só corrige a escala de raios em px, por isso lemos os raios em pixels. */
function px(node: Element, value: string) {
   const amount = parseFloat(value);
   if (!Number.isFinite(amount)) return undefined;
   return value.trim().endsWith("rem")
      ? amount * parseFloat(getComputedStyle(node.ownerDocument.documentElement).fontSize)
      : amount;
}

/* ------------------------------------------------------------------ */
/* Componente                                                          */
/* ------------------------------------------------------------------ */
export function Card({
   title,
   description,
   media,
   action,
   avatar,
   meta,
   status,
   details,
   open: openProp,
   defaultOpen = false,
   onOpenChange,
   children,
   className,
   style,
   ...props
}: CardProps) {
   const reduced = useReducedMotion() ?? false;
   const group = useId();
   const cardRef = useRef<HTMLElement>(null);
   const descriptionRef = useRef<HTMLParagraphElement>(null);
   const [uncontrolled, setUncontrolled] = useState(defaultOpen);
   const [hovered, setHovered] = useState(false);
   const [geometry, setGeometry] = useState<Geometry>({});
   const [landing, setLanding] = useState<Landing | null>(null);
   const open = details ? openProp ?? uncontrolled : false;
   const morph = Boolean(details) && !reduced;
   const returning = !open && landing !== null;
   const hasDescription = Boolean(description);
   const setOpen = useCallback(
      (next: boolean) => {
         if (openProp === undefined) setUncontrolled(next);
         onOpenChange?.(next);
      },
      [openProp, onOpenChange],
   );

   // O quick look mantém a largura de linha do card, para a descrição não reajustar durante a viagem.
   useEffect(() => {
      const node = cardRef.current,
         text = descriptionRef.current;
      if (!morph || !node || typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(() => {
         const computed = getComputedStyle(node);
         const radius = px(node, computed.borderTopLeftRadius),
            surface = px(node, computed.getPropertyValue("--radius-surface")),
            measure = text?.offsetWidth || undefined;
         setGeometry((current) =>
            current.card !== undefined && current.measure === measure
               ? current
               : { card: current.card ?? radius, panel: current.panel ?? surface, measure },
         );
      });
      observer.observe(node);
      if (text) observer.observe(text);
      return () => observer.disconnect();
   }, [morph, hasDescription]);

   // Ao fechar, o quick look continua montado e volta à caixa do card.
   const wasOpen = useRef(open);
   useLayoutEffect(() => {
      const closed = wasOpen.current && !open;
      wasOpen.current = open;
      const node = cardRef.current;
      if (open) setLanding(null);
      else if (closed && morph && node) {
         const box = node.getBoundingClientRect();
         setLanding({ top: box.top, left: box.left, width: box.width, height: box.height });
      }
   }, [open, morph]);

   // Quando a superfície aterra, o card assume.
   useEffect(() => {
      if (!returning) return;
      const timer = window.setTimeout(() => setLanding(null), RETURN_MS);
      return () => window.clearTimeout(timer);
   }, [returning]);

   /** As mesmas peças existem no card e no quick look; o layoutId partilhado deixa cada uma viajar entre os dois. */
   const shared = (id: string, side: Side, layout: true | "position" = true): MotionProps =>
      morph
         ? {
            layoutId: id,
            layout,
            layoutCrossfade: false,
            layoutDependency: side === "card" ? open : returning ? "return" : "panel",
            transition: { layout: side === "card" ? settle : grow },
         }
         : {};

   const footer = (side: Side) =>
      avatar || meta || status || action ? (
         <div className={s.footer}>
            {avatar || meta || status ? (
               <motion.div className={s.byline} {...shared("byline", side, "position")}>
                  {avatar ? <span className={s.avatar}>{avatar}</span> : null}
                  <span className={s.bylineText}>
                     {meta ? <span className={s.meta}>{meta}</span> : null}
                     {status ? <Status text={status} reduced={reduced} /> : null}
                  </span>
               </motion.div>
            ) : null}
            {action ? (
               <motion.div className={s.action} {...shared("action", side, "position")}>
                  {action}
               </motion.div>
            ) : null}
         </div>
      ) : null;

   const card = (
      <motion.article
         {...(props as HTMLMotionProps<"article">)}
         ref={cardRef}
         className={[s.card, className].filter(Boolean).join(" ")}
         style={{ ...style, borderRadius: geometry.card ?? style?.borderRadius }}
         data-hover={hovered || undefined}
         whileHover={reduced ? undefined : { y: -2 }}
         onHoverStart={() => setHovered(true)}
         onHoverEnd={() => setHovered(false)}
         {...shared("card", "card")}
         transition={{ default: spring.snappy, layout: settle }}
      >
         {media ? (
            <motion.div className={s.media} {...shared("media", "card")}>
               <motion.div
                  className={s.zoom}
                  initial={false}
                  animate={{ scale: hovered && !reduced ? ZOOM : 1 }}
                  transition={hovered ? zoomIn : zoomOut}
               >
                  {media}
               </motion.div>
            </motion.div>
         ) : null}
         <div className={`${s.content} p-4`}>
            <motion.h3 className={`${s.title} text-base`} {...shared("title", "card")}>
               {details ? (
                  <Dialog.Trigger asChild>
                     <button type="button" className={s.trigger}>
                        {title}
                     </button>
                  </Dialog.Trigger>
               ) : (
                  title
               )}
            </motion.h3>
            {description ? (
               <motion.p ref={descriptionRef} className={s.description} {...shared("description", "card", "position")}>
                  {description}
               </motion.p>
            ) : null}
            {children}
            {footer("card")}
         </div>
      </motion.article>
   );

   if (!details) return card;

   return (
      <Dialog.Root open={open} onOpenChange={setOpen}>
         <LayoutGroup id={group}>
            {card}
            <AnimatePresence>
               {(open || returning) && (
                  <Dialog.Portal key="quick-look" forceMount>
                     <AnimatePresence>
                        {open && (
                           <Dialog.Overlay key="overlay" asChild forceMount>
                              <motion.div
                                 className={s.overlay}
                                 initial={{ opacity: 0 }}
                                 animate={{ opacity: 1 }}
                                 exit={{
                                    opacity: 0,
                                    transition: reduced ? fade : { duration: duration.exit, ease: [...ease.standard] },
                                 }}
                                 transition={reduced ? fade : { duration: duration.standard, ease: [...ease.enter] }}
                              />
                           </Dialog.Overlay>
                        )}
                     </AnimatePresence>
                     <Dialog.Content asChild forceMount {...(description ? {} : { "aria-describedby": undefined })}>
                        <motion.div
                           className={s.panel}
                           data-framer-portal-id={group}
                           data-returning={returning || undefined}
                           layoutScroll
                           style={
                              {
                                 borderRadius: geometry.panel,
                                 "--card-measure": geometry.measure ? `${geometry.measure}px` : undefined,
                                 ...(landing && returning
                                    ? {
                                       "--landing-top": `${landing.top}px`,
                                       "--landing-left": `${landing.left}px`,
                                       "--landing-width": `${landing.width}px`,
                                       "--landing-height": `${landing.height}px`,
                                    }
                                    : {}),
                              } as CSSProperties
                           }
                           {...(morph
                              ? {
                                 ...shared("card", "panel"),
                                 initial: false,
                                 animate:
                                    geometry.card !== undefined && geometry.panel !== undefined
                                       ? { borderRadius: returning ? geometry.card : geometry.panel }
                                       : undefined,
                                 transition: { layout: returning ? settle : grow, borderRadius: returning ? settle : grow },
                                 exit: { opacity: 0, transition: { duration: 0 } },
                              }
                              : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0, transition: fade }, transition: fade })}
                        >
                           {media ? (
                              <motion.div className={s.media} {...shared("media", "panel")}>
                                 <motion.div
                                    className={s.zoom}
                                    initial={{ scale: hovered && !reduced ? ZOOM : 1 }}
                                    animate={{ scale: 1 }}
                                    transition={grow}
                                 >
                                    {media}
                                 </motion.div>
                              </motion.div>
                           ) : null}

                           <motion.span
                              className={s.closeSlot}
                              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                              animate={returning ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
                              transition={returning ? fade : reduced ? fade : closeIn}
                           >
                              <Dialog.Close asChild>
                                 <motion.button
                                    type="button"
                                    className={s.close}
                                    aria-label="Close quick look"
                                    whileTap={reduced ? undefined : { scale: 0.94 }}
                                    transition={spring.snappy}
                                 >
                                    <X width={16} height={16} strokeWidth={1.75} aria-hidden="true" />
                                 </motion.button>
                              </Dialog.Close>
                           </motion.span>

                           <div className={`${s.content} p-6`}>
                              <Dialog.Title asChild>
                                 <motion.h2 className={`${s.title} text-2xl`} {...shared("title", "panel")}>
                                    {title}
                                 </motion.h2>
                              </Dialog.Title>
                              {description ? (
                                 <Dialog.Description asChild>
                                    <motion.p
                                       className={`${s.description} max-w-(--card-measure,none)`}
                                       {...shared("description", "panel", "position")}
                                    >
                                       {description}
                                    </motion.p>
                                 </Dialog.Description>
                              ) : null}
                              {children}
                              {footer("panel")}
                              <motion.div
                                 className={s.details}
                                 initial={reduced ? false : { opacity: 0, y: 6 }}
                                 animate={returning ? { opacity: 0, y: 0 } : { opacity: 1, y: 0 }}
                                 exit={{ opacity: 0, transition: fade }}
                                 transition={returning || reduced ? fade : reveal}
                              >
                                 {details}
                              </motion.div>
                           </div>
                        </motion.div>
                     </Dialog.Content>
                  </Dialog.Portal>
               )}
            </AnimatePresence>
         </LayoutGroup>
      </Dialog.Root>
   );
}