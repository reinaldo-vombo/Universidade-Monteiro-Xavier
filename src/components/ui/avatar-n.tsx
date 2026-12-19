import React, { useLayoutEffect, useRef, useState, type HTMLAttributes } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { motionTokens } from "../../lib/helpers/motion-tokens";
import { ArcImage } from "../ArcImage";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
   name: string;
   src?: string;
   size?: "sm" | "md" | "lg" | "xl";
   status?: "online" | "offline";
}

const sizeClasses = {
   sm: "size-7 text-[0.625rem]",
   md: "size-9 text-xs",
   lg: "size-12 text-base",
   xl: "size-[88px] text-2xl",
} as const;

const dotSizeClasses = {
   sm: "size-2",
   md: "size-2.5",
   lg: "size-3",
   xl: "size-4",
} as const;

const statusClasses = {
   online: "bg-emerald-500",
   offline: "bg-neutral-400",
} as const;

const imageSizes = { sm: "28px", md: "36px", lg: "48px", xl: "88px" } as const;

export function Avatar({ name, src, size = "md", status, className, ...props }: AvatarProps) {
   const initials = name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");
   const reduceMotion = !!useReducedMotion();
   const image = useRef<HTMLImageElement>(null);
   const [failedSrc, setFailedSrc] = useState<string>();

   // Uma foto já decodificada aparece de imediato. Uma que ainda carrega espera e faz fade-in a partir de um blur suave.
   useLayoutEffect(() => {
      const node = image.current;
      if (node && !node.complete) node.dataset.loading = "";
   }, [src]);

   const showImage = src && failedSrc !== src;

   return (
      <span
         {...props}
         className={[
            "relative inline-grid shrink-0 place-items-center rounded-full",
            "bg-neutral-200 font-semibold uppercase leading-none text-neutral-700 select-none",
            "dark:bg-neutral-700 dark:text-neutral-100",
            sizeClasses[size],
            className,
         ]
            .filter(Boolean)
            .join(" ")}
         role="img"
         aria-label={`${name}${status ? `, ${status}` : ""}`}
      >
         {showImage ? (
            <ArcImage
               key={src}
               ref={image}
               src={src}
               alt=""
               fill
               sizes={imageSizes[size]}
               className="rounded-full"
               onLoad={(event) => {
                  delete event.currentTarget.dataset.loading;
               }}
               onError={() => setFailedSrc(src)}
            />
         ) : (
            <span aria-hidden="true">{initials}</span>
         )}

         <AnimatePresence initial={false}>
            {status && (
               <motion.i
                  key={status}
                  className={[
                     "absolute bottom-0 right-0 block rounded-full",
                     "ring-2 ring-white dark:ring-neutral-900",
                     dotSizeClasses[size],
                     statusClasses[status],
                  ].join(" ")}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{
                     opacity: 0,
                     scale: 0.6,
                     transition: { duration: reduceMotion ? 0 : motionTokens.duration.fast },
                  }}
                  transition={reduceMotion ? { duration: 0 } : motionTokens.spring.snappy}
               />
            )}
         </AnimatePresence>
      </span>
   );
}