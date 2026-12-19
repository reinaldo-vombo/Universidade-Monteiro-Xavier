import React, { forwardRef, type ImgHTMLAttributes } from "react";

export interface ArcImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
   src: string;
   alt: string;
   /** Preenche o elemento pai (que deve ser `relative`), com object-cover. */
   fill?: boolean;
}

/**
 * Imagem com fade-in a partir de um blur suave.
 * Quem a usa marca `data-loading` enquanto a foto carrega e remove-o no onLoad;
 * o Tailwind trata do resto através do variant `data-[loading]`.
 */
export const ArcImage = forwardRef<HTMLImageElement, ArcImageProps>(function ArcImage(
   { src, alt, fill = false, className, loading = "lazy", decoding = "async", ...props },
   ref,
) {
   const classes = [
      "transition-[opacity,filter] duration-300 ease-out motion-reduce:transition-none",
      "data-[loading]:opacity-0 data-[loading]:blur-md",
      fill ? "absolute inset-0 size-full object-cover" : "",
      className,
   ]
      .filter(Boolean)
      .join(" ");

   return (
      <img
         {...props}
         ref={ref}
         src={src}
         alt={alt}
         loading={loading}
         decoding={decoding}
         className={classes}
      />
   );
});