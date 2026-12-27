import React from 'react'
import { motion, useReducedMotion, Variants } from 'framer-motion'
import PageHeader from '@/components/layout/banner'
import { Turno, useCursos } from '@/lib/hooks/queries/use-cursos';
import CursoCard from '@/feature/undergraduate/curso-card';
import { images } from '@/images';
import { HeadFC } from 'gatsby';
import { SEO } from '@/components/seo/seo';
import DescobreMore from '@/feature/campus/descobre-more';

type Foto = { src: string; alt: string; classe: string; fundo: string };
type Aviso = { titulo: string; detalhe: string; icone: string; classe: string };

const fotos: Foto[] = [
   { src: images.campus9, alt: "Estudante a assistir a uma aula", classe: "left-[4%] top-[11%] h-[71%] w-[38%]", fundo: "linear-gradient(160deg,#aab5e0,#263c8f)" },
   { src: images.campus10, alt: "Estudante a refletir", classe: "left-[33%] top-0 z-10 h-[80%] w-[39%]", fundo: "linear-gradient(160deg,#f6d59c,#c77f24)" },
   { src: images.campus11, alt: "Estudante com computador", classe: "left-[62%] top-[20%] h-[68%] w-[35%]", fundo: "linear-gradient(160deg,#b9d3c6,#3d6b5a)" },
];

const avisos: Aviso[] = [
   { titulo: "Matrícula confirmada", detalhe: "Há 2 minutos", classe: "left-0 top-[1%]", icone: "M5 12l5 5L20 7" },
   { titulo: "Próxima aula ao vivo", detalhe: "Quinta-feira, 18h00", classe: "-right-[2%] top-[45%]", icone: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" },
   { titulo: "Certificado disponível", detalhe: "Módulo 1 concluído", classe: "bottom-[3%] left-[12%]", icone: "M2 9l10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6" },
];

const grupo: Variants = {
   oculto: {},
   visivel: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
   oculto: { opacity: 0, y: 24 },
   visivel: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const botao =
   "rounded-full border px-6 py-4 text-[0.95rem] font-semibold focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#e8a33d]";

const filtros: ("Todos" | Turno)[] = ["Todos", "Manhã", "Tarde", "Noite"];
export default function Undergraduate() {
   const reduzir = useReducedMotion();
   const cursos = useCursos();
   const [turno, setTurno] = React.useState<(typeof filtros)[number]>("Todos");
   const visiveis = cursos.filter((c) => turno === "Todos" || c.shifts?.includes(turno));

   return (
      <section className='bg-[#fffdf9]'>
         <PageHeader title="Graduação" />
         <div className="container py-16 lg:py-25 overflow-x-hidden font-['Instrument_Sans',sans-serif] text-[#172447]">
            <div className="grid min-h-svh items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
               {/* Texto */}
               <motion.section variants={grupo} initial={reduzir ? false : "oculto"} animate="visivel">
                  <motion.p variants={item} className="inline-flex items-center gap-2.5 rounded-full bg-[#e9ecf8] px-4 py-2 text-sm font-medium text-[#263c8f]">
                     <span className="size-1.75 rounded-full bg-[#e8a33d]" />
                     Inscrições abertas
                  </motion.p>

                  <motion.h1 variants={item} className="mb-6 mt-7 font-['Fraunces',serif] text-[clamp(3rem,6.2vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
                     O seu futuro académico{" "}
                     <span className="bg-[linear-gradient(transparent_72%,#f6d59c_72%_90%,transparent_90%)] text-[#263c8f]">
                        começa aqui.
                     </span>
                  </motion.h1>

                  <motion.p variants={item} className="max-w-124 text-lg leading-relaxed text-[#5d647a]">
                     Aulas, materiais, avaliações e acompanhamento de docentes num só lugar,
                     para aprender com clareza do primeiro ao último módulo.
                  </motion.p>

                  <motion.div variants={item} className="my-9 flex flex-wrap gap-3">
                     <motion.a href="#inscricao" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className={`${botao} border-[#263c8f] bg-[#263c8f] text-white shadow-lg shadow-[#263c8f]/25`}>
                        Inscrever-me →
                     </motion.a>
                     <motion.a href="#programa" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className={`${botao} border-[#dcdde5]`}>
                        Ver programa
                     </motion.a>
                  </motion.div>

                  <motion.div variants={item} className="flex items-center gap-4 text-[0.95rem]">
                     <div className="flex -space-x-3" aria-hidden="true">
                        {["AM", "JC", "LS", "+"].map((inicial) => (
                           <span key={inicial} className="grid size-10 place-items-center rounded-full border-[3px] border-[#fffdf9] bg-[#dfe3f5] text-xs font-semibold">
                              {inicial}
                           </span>
                        ))}
                     </div>
                     <p>Junte-se à nossa comunidade de estudantes</p>
                  </motion.div>
               </motion.section>

               {/* Composição visual */}
               <div className="relative mx-auto aspect-square w-full max-w-160 @container">
                  <div className="absolute inset-x-0 bottom-0 top-[8%] rounded-[34px] bg-[#f4f0e6]" />

                  {fotos.map((foto, i) => (
                     <motion.div
                        key={foto.src}
                        role="img"
                        aria-label={foto.alt}
                        initial={reduzir ? false : { opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className={`absolute rounded-[26px] border-4 border-white bg-cover bg-center shadow-xl shadow-[#172447]/15 ${foto.classe}`}
                        style={{ backgroundImage: `url(${foto.src}), ${foto.fundo}` }}
                     />
                  ))}

                  {avisos.map((aviso, i) => (
                     <motion.div
                        key={aviso.titulo}
                        initial={reduzir ? false : { opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + i * 0.2, type: "spring", stiffness: 220, damping: 18 }}
                        className={`absolute z-20 ${aviso.classe}`}
                     >
                        <motion.div
                           animate={reduzir ? undefined : { y: [0, -8, 0] }}
                           transition={{ duration: 5, delay: i * 1.2, repeat: Infinity, ease: "easeInOut" }}
                           className="flex items-center gap-[0.8em] whitespace-nowrap rounded-full bg-white py-[0.75em] pl-[0.75em] pr-[1.1em] text-[clamp(0.62rem,2.4cqw,0.9rem)] shadow-xl shadow-[#172447]/15"
                        >
                           <span className="grid size-[2.6em] shrink-0 place-items-center rounded-full bg-[#e9ecf8] text-[#263c8f]">
                              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[55%] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">
                                 <path d={aviso.icone} />
                              </svg>
                           </span>
                           <div>
                              <p className="font-semibold">{aviso.titulo}</p>
                              <p className="text-[0.86em] text-[#5d647a]">{aviso.detalhe}</p>
                           </div>
                        </motion.div>
                     </motion.div>
                  ))}
               </div>
            </div>
            <header className="my-10 flex flex-wrap items-end justify-between gap-6">
               <h2 className="max-w-md font-serif text-4xl font-semibold leading-tight text-[#172447] md:text-5xl">
                  Escolhe o curso e o teu horário
               </h2>

               <div role="group" aria-label="Filtrar por turno" className="flex flex-wrap gap-1 rounded-full bg-[#f4f0e6] p-1">
                  {filtros.map((f) => (
                     <button key={f} type="button" aria-pressed={turno === f} onClick={() => setTurno(f)} className="relative rounded-full px-4 py-2 text-sm font-medium">
                        {turno === f && <motion.span layoutId="turno-ativo" className="absolute inset-0 rounded-full bg-white shadow" />}
                        <span className="relative">{f}</span>
                     </button>
                  ))}
               </div>
            </header>

            {visiveis.length === 0 ? (
               <p>Ainda não há cursos neste turno.</p>
            ) : (
               <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {visiveis.map((curso) => (
                     <motion.li key={`${curso.departamento.slug}-${curso.slug}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <CursoCard curso={curso} />
                     </motion.li>
                  ))}
               </ul>
            )}
         </div>
         <DescobreMore />
      </section>
   )
}
export const Head: HeadFC = () => (
   <SEO
      title="Graduação"
      description="Conheça os cursos de graduação do IMETRO. Explore a nossa oferta formativa em diferentes áreas do conhecimento e descubra oportunidades para construir o seu futuro académico e profissional."
      keyWords={[
         "IMETRO",
         "graduação em Angola",
         "cursos superiores em Angola",
         "cursos de licenciatura",
         "bacharelato",
         "ensino superior em Angola",
         "formação académica",
         "cursos universitários",
         "Universidade IMETRO",
      ]}
   />
)