import React, { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { StaticImage } from "gatsby-plugin-image";
import { motion } from 'framer-motion'

const cartazes = [
   <StaticImage className="h-full" key="reingresso" src="../../images/exame.png" alt="Reingresso: uma pausa não precisa ser o fim" width={640} placeholder="blurred" />,
   <StaticImage className="h-full" key="transferencia" src="../../images/exame2.png" alt="Transferência para o IMETRO" width={640} placeholder="blurred" />,
   <StaticImage className="h-full" key="conclusao" src="../../images/exame3.png" alt="Volta, continua e conclui o teu curso" width={640} placeholder="blurred" />,
];

const foco = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#3A9BD9]";

export function Poster() {
   const [frente, setFrente] = useState(0);
   const reduzir = useReducedMotion();
   const total = cartazes.length;

   return (
      <div className="mx-auto w-full max-w-90">
         <button
            type="button"
            onClick={() => setFrente((f) => (f + 1) % total)}
            aria-label="Ver o cartaz seguinte"
            className={`relative block aspect-2/3 w-full ${foco}`}
         >
            {cartazes.map((cartaz, i) => {
               const posicao = (i - frente + total) % total;
               return (
                  <motion.span
                     key={cartaz.key}
                     aria-hidden={posicao !== 0}
                     initial={false}
                     animate={{ rotate: posicao * 5, x: posicao * 22, scale: 1 - posicao * 0.04 }}
                     transition={reduzir ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 24 }}
                     style={{ zIndex: total - posicao }}
                     className="absolute inset-0 block overflow-hidden rounded-xl border-[6px] border-white bg-white shadow-2xl shadow-black/30"
                  >
                     {cartaz}
                  </motion.span>
               );
            })}
         </button>
         <p className="mt-5 text-center text-sm font-semibold text-[#071A3D]">
            Toca no cartaz para ver o seguinte ({frente + 1} de {total})
         </p>
      </div>
   );
}