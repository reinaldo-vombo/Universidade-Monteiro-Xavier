// Adaptado de "Goo Menu", DesignBookmark (https://designbookmark.com/motion/goo-menu)
import {
   animate, AnimatePresence, motion, MotionValue, useAnimationFrame, useInView,
   useMotionValue, useReducedMotion, useTransform, useVelocity,
} from 'framer-motion';
import { GatsbyImage, IGatsbyImageData } from 'gatsby-plugin-image';
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export type TMember = {
   id: string;
   name: string;
   department?: string;
   email?: string;
   role: string;
   bio?: string;
   photo: IGatsbyImageData;
};
type TOrbitProps = {
   members: TMember[];
   title?: string;
   activeId: string | null;
   onActiveChange: (id: string | null) => void;
};
const spring = (stiffness: number, damping: number) => ({ type: 'spring' as const, stiffness, damping });
const OUT = spring(230, 15);
const IN = spring(520, 34);
const RELEASE = spring(300, 12);
const MORPH = spring(260, 22);

// Resistência elástica ao arrastar
const band = (v: number, d = 70) => Math.sign(v) * d * (1 - 1 / ((Math.abs(v) * 0.55) / d + 1));

type TMemberProps = {
   layerBlob: HTMLElement;
   layerUi: HTMLElement;
   member: TMember;
   base: number;
   index: number;
   size: number;
   radius: number;
   angle: MotionValue<number>;
   visible: boolean;
   selected: boolean;
   dimmed: boolean;
   onSelect: (el: HTMLButtonElement) => void;
   onHold: (hold: boolean) => void;
};

const Member = ({
   layerBlob, layerUi, member, base, index, size, radius, angle,
   visible, selected, dimmed, onSelect, onHold,
}: TMemberProps) => {
   const reduce = useReducedMotion();
   const r = useMotionValue(0);
   const dx = useMotionValue(0);
   const dy = useMotionValue(0);
   const dragged = useRef(false);

   // sai do centro para a órbita; quando seleccionado, regressa ao centro
   useEffect(() => {
      const target = visible && !selected ? radius : 0;
      if (reduce) return r.set(target);
      const controls = animate(r, target, {
         ...(selected ? IN : OUT),
         delay: selected ? 0 : index * 0.045,
      });
      return () => controls.stop();
   }, [visible, selected, radius, reduce, index, r]);

   const x = useTransform([r, angle, dx], ([rv, a, d]: number[]) => rv * Math.cos(((base + a) * Math.PI) / 180) + d);
   const y = useTransform([r, angle, dy], ([rv, a, d]: number[]) => rv * Math.sin(((base + a) * Math.PI) / 180) + d);

   // estica a gota na direcção do movimento
   const vx = useVelocity(x);
   const vy = useVelocity(y);
   const stretch = useTransform([vx, vy], ([a, b]: number[]) => (reduce ? 1 : 1 + Math.min(Math.hypot(a, b) / 2600, 0.32)));
   const squash = useTransform(stretch, (s) => 1 / s);
   const rotate = useTransform([vx, vy], ([a, b]: number[]) => (Math.atan2(b, a) * 180) / Math.PI);

   const box = { width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 };

   const release = () => {
      animate(dx, 0, RELEASE);
      animate(dy, 0, RELEASE);
      onHold(false);
   };

   return (
      <>
         {createPortal(
            <motion.div className="absolute left-1/2 top-1/2" style={{ ...box, x, y }}>
               <motion.div
                  className="h-full w-full rounded-full bg-neutral-200"
                  style={{ rotate, scaleX: stretch, scaleY: squash }}
               />
            </motion.div>,
            layerBlob,
         )}
         {createPortal(
            <motion.div className="absolute left-1/2 top-1/2" style={{ ...box, x, y }}>
               <motion.button
                  type="button"
                  aria-label={`Ver perfil de ${member.name}, ${member.role}`}
                  className="group pointer-events-auto relative h-full w-full touch-none rounded-full p-1 outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                  initial={false}
                  animate={{ opacity: !visible || selected ? 0 : dimmed ? 0.35 : 1 }}
                  whileHover={{ scale: 1.14 }}
                  whileTap={{ scale: 0.92 }}
                  transition={spring(500, 18)}
                  tabIndex={dimmed || selected ? -1 : 0}
                  onHoverStart={() => onHold(true)}
                  onHoverEnd={() => onHold(false)}
                  onFocus={() => onHold(true)}
                  onBlur={() => onHold(false)}
                  onPointerDown={() => (dragged.current = false)}
                  onPanStart={() => {
                     dragged.current = true;
                     onHold(true);
                  }}
                  onPan={(_, info) => {
                     dx.set(band(info.offset.x));
                     dy.set(band(info.offset.y));
                  }}
                  onPanEnd={release}
                  onClick={(e) => {
                     e.stopPropagation();
                     if (!dragged.current) onSelect(e.currentTarget);
                  }}
               >
                  <span className="pointer-events-none block h-full w-full overflow-hidden rounded-full">
                     <GatsbyImage image={member.photo} alt="" className="h-full w-full" />
                  </span>
                  <span className="pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
                     {member.name}
                  </span>
               </motion.button>
            </motion.div>,
            layerUi,
         )}
      </>
   );
};

const MembersOrbit = ({ members, title = 'Quem nos faz', activeId, onActiveChange: setActiveId }: TOrbitProps) => {
   const stage = useRef<HTMLDivElement>(null);
   const opener = useRef<HTMLElement | null>(null);
   const closer = useRef<HTMLButtonElement>(null);
   const held = useRef(false);
   const [layerBlob, setLayerBlob] = useState<HTMLDivElement | null>(null);
   const [layerUi, setLayerUi] = useState<HTMLDivElement | null>(null);
   const [box, setBox] = useState({ w: 0, h: 0 });
   const visible = useInView(stage, { once: true, amount: 0.4 });
   const reduce = useReducedMotion();
   const angle = useMotionValue(-90);

   const active = members.find((m) => m.id === activeId);
   const size = box.w < 640 ? 64 : 92;
   const radius = Math.max(0, Math.min(box.w, box.h) / 2 - size / 2 - 24);
   const hub = box.w < 640 ? 132 : 180;
   const card = { w: Math.min(340, box.w - 32), h: Math.min(460, box.h - 32) };

   useEffect(() => {
      const el = stage.current!;
      const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
      ro.observe(el);
      return () => ro.disconnect();
   }, []);

   // rotação lenta; pára ao passar o rato ou com o perfil aberto
   useAnimationFrame((_, delta) => {
      if (!reduce && !held.current && !activeId) angle.set(angle.get() + delta * 0.004);
   });

   const close = () => {
      setActiveId(null);
      held.current = false;
      requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
   };

   useEffect(() => {
      if (!activeId) return;
      opener.current = document.activeElement as HTMLElement;
      closer.current?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
   }, [activeId]);

   const shape = {
      width: active ? card.w : hub,
      height: active ? card.h : hub,
      borderRadius: active ? 32 : hub / 2,
   };
   const centered = 'absolute left-1/2 top-1/2';

   return (
      <div ref={stage} onClick={close} className="relative h-160 max-h-[85vh] min-h-115 w-full overflow-hidden">
         <svg width="0" height="0" className="absolute" aria-hidden="true">
            <filter id="members-goo" x="-50%" y="-50%" width="200%" height="200%">
               <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b" />
               <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" result="g" />
               <feComposite in="SourceGraphic" in2="g" operator="atop" />
            </filter>
         </svg>

         {/* órbita */}
         <div
            aria-hidden="true"
            className={`${centered} -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-neutral-300`}
            style={{ width: radius * 2, height: radius * 2 }}
         />

         {/* camada líquida */}
         <div ref={setLayerBlob} className="absolute inset-0" style={{ filter: 'url(#members-goo)' }}>
            {box.w > 0 && (
               <motion.div
                  className={`${centered} bg-neutral-200`}
                  style={{ x: '-50%', y: '-50%' }}
                  initial={false}
                  animate={shape}
                  transition={reduce ? { duration: 0 } : MORPH}
               />
            )}
         </div>

         {/* fotos */}
         <div ref={setLayerUi} className="pointer-events-none absolute inset-0" />

         {layerBlob && layerUi && radius > 0 &&
            members.map((member, i) => (
               <Member
                  key={member.id}
                  layerBlob={layerBlob}
                  layerUi={layerUi}
                  member={member}
                  index={i}
                  base={(360 / members.length) * i}
                  size={size}
                  radius={radius}
                  angle={angle}
                  visible={visible}
                  selected={member.id === activeId}
                  dimmed={!!activeId && member.id !== activeId}
                  onHold={(v) => (held.current = v)}
                  onSelect={(el) => {
                     opener.current = el;
                     setActiveId(member.id);
                  }}
               />
            ))}

         {/* centro: título ou perfil expandido */}
         {box.w > 0 && (
            <motion.div
               className={`${centered} z-10 overflow-hidden ${active ? '' : 'pointer-events-none'}`}
               style={{ x: '-50%', y: '-50%' }}
               initial={false}
               animate={shape}
               transition={reduce ? { duration: 0 } : MORPH}
               onClick={(e) => e.stopPropagation()}
            >
               <AnimatePresence mode="wait" initial={false}>
                  {active ? (
                     <motion.div
                        key={active.id}
                        role="dialog"
                        aria-label={active.name}
                        className="absolute inset-0 flex flex-col bg-neutral-900 text-white"
                        initial={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
                        animate={{ opacity: 1, scale: 1, transition: { ...MORPH, delay: 0.12 } }}
                        exit={{ opacity: 0, transition: { duration: 0.12 } }}
                     >
                        <div className="min-h-0 flex-1">
                           <GatsbyImage image={active.photo} alt={active.name} className="h-full w-full" />
                        </div>
                        <div className="p-6">
                           <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">{active.role}</p>
                           <h3 className="mt-2 text-2xl font-bold leading-tight">{active.name}</h3>
                           {active.bio && <p className="mt-2 line-clamp-3 text-sm text-neutral-300">{active.bio}</p>}
                        </div>
                        <button
                           ref={closer}
                           type="button"
                           onClick={close}
                           aria-label="Fechar perfil"
                           className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-xl text-neutral-900"
                        >
                           ×
                        </button>
                     </motion.div>
                  ) : (
                     <motion.p
                        key="title"
                        className="absolute inset-0 grid place-items-center px-4 text-center text-xl font-bold leading-tight text-neutral-900 sm:text-2xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                     >
                        {title}
                     </motion.p>
                  )}
               </AnimatePresence>
            </motion.div>
         )}
      </div>
   );
};

export default MembersOrbit;