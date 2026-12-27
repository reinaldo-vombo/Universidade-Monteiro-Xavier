import React from 'react'
import { HeadFC, Link } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import PageHeader from '@/components/layout/banner'
import { SEO } from '@/components/seo/seo'

const factos = [
   { valor: "32+", legenda: "anos de experiência" },
   { valor: "180+", legenda: "publicações científicas" },
   { valor: "12", legenda: "prémios nacionais" },
   { valor: "6", legenda: "mandatos" },
]

const viceReitores = [
   {
      nome: "Prof.ª Dra. Carla Mendes",
      cargo: "Vice-Reitora para a Investigação",
      area: "Ciências Naturais e Ambiente",
   },
   {
      nome: "Prof. Dr. António Ferreira",
      cargo: "Vice-Reitor para o Ensino",
      area: "Pedagogia e Inovação Curricular",
   },
   {
      nome: "Prof.ª Dra. Sofia Lopes",
      cargo: "Vice-Reitora para a Cooperação",
      area: "Relações Internacionais",
   },
]

const serif = "font-['Newsreader_Variable',Georgia,serif]"
const container = "mx-auto max-w-6xl px-6 md:px-10"
const focus =
   "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"

const ViceChandelerPage = () => {
   return (
      <section className="bg-[#FBFBF9] font-['Schibsted_Grotesk_Variable',sans-serif] text-[#14213D]">
         <PageHeader title='Reitoria do Imetro' description='' />
         <header className={`container pt-32`}>
            <Link
               to="/campus"
               className={`text-sm underline underline-offset-4 hover:text-[#A4161A] ${focus}`}
            >
               Voltar à Vida no Campus
            </Link>

            <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.25fr_1fr]">
               <div className="pb-4 lg:pb-16">
                  <h1
                     className={`${serif} text-[clamp(4.5rem,13vw,10rem)] leading-[0.85] tracking-[-0.045em]`}
                  >
                     Reitoria
                  </h1>
                  <p className="mt-8 max-w-md text-lg leading-8 text-[#4A5468]">
                     O órgão de gestão superior da universidade: quem a dirige e com
                     que compromisso.
                  </p>
               </div>

               <figure className="relative mx-auto w-full max-w-md pl-5 pt-5">
                  <div aria-hidden="true" className="absolute inset-y-0 left-0 right-16 bg-[#A4161A]" />
                  <StaticImage
                     src="../../images/R.jpeg"
                     alt="Prof. Dr. João Manuel, Reitor"
                     width={900}
                     aspectRatio={3 / 4}
                     placeholder="blurred"
                     loading="eager"
                     imgStyle={{ objectPosition: "top" }}
                     className="w-full"
                  />
                  <figcaption className="relative bg-[#FBFBF9] py-4 pl-4">
                     <p className={`${serif} text-2xl`}>Prof. Dr. João Manuel</p>
                     <p className="mt-1 text-sm text-[#4A5468]">Reitor desde 2018</p>
                  </figcaption>
               </figure>
            </div>
         </header>

         {/* Carta do Reitor */}
         <section aria-labelledby="mensagem" className="mt-20 border-t border-[#14213D]">
            <div className={`${container} grid gap-12 py-20 lg:grid-cols-[1fr_2.2fr]`}>
               <div className="lg:sticky lg:top-28 lg:self-start">
                  <h2 id="mensagem" className={`${serif} text-3xl`}>
                     Mensagem do Reitor
                  </h2>
                  <dl className="mt-8 border-t border-[#D9DCE3]">
                     {factos.map(f => (
                        <div
                           key={f.legenda}
                           className="flex flex-row-reverse items-baseline justify-end gap-3 border-b border-[#D9DCE3] py-3"
                        >
                           <dt className="text-sm text-[#4A5468]">{f.legenda}</dt>
                           <dd className={`${serif} w-20 text-3xl tabular-nums`}>{f.valor}</dd>
                        </div>
                     ))}
                  </dl>
               </div>

               <div className="max-w-2xl">
                  <blockquote
                     className={`${serif} text-3xl italic leading-snug tracking-tight md:text-[2.6rem]`}
                  >
                     “A universidade é o espaço onde o conhecimento encontra a
                     responsabilidade, e onde cada geração constrói o amanhã que o
                     mundo necessita.”
                  </blockquote>

                  <div className={`${serif} mt-10 space-y-6 text-xl leading-[1.7] text-[#2B3448]`}>
                     <p>
                        É com profundo sentido de missão que assumo a liderança desta
                        instituição centenária, comprometida com a excelência académica,
                        a investigação científica de impacto e a formação integral de
                        cidadãos responsáveis e inovadores.
                     </p>
                     <p>
                        Ao longo dos últimos anos, temos investido na modernização das
                        nossas infraestruturas, no fortalecimento das parcerias
                        internacionais e no apoio ao corpo docente e discente. O nosso
                        compromisso é claro: construir uma universidade aberta ao mundo,
                        inclusiva e preparada para os desafios do século XXI.
                     </p>
                     <p>
                        Convido toda a comunidade académica a ser parte ativa desta
                        jornada transformadora, contribuindo com ideias, dedicação e o
                        espírito crítico que sempre nos distinguiu.
                     </p>
                  </div>

                  <footer className="mt-12">
                     <p className={`${serif} text-4xl italic text-[#A4161A]`}>João Manuel</p>
                     <p className="mt-3 text-sm leading-6 text-[#4A5468]">
                        Doutoramento em Ciências Jurídicas, Universidade de Lisboa
                     </p>
                  </footer>
               </div>
            </div>
         </section>

         {/* Vice-Reitores */}
         <section aria-labelledby="vice" className="bg-[#E9EDF4] py-20">
            <div className={container}>
               <h2 id="vice" className={`${serif} text-4xl tracking-tight md:text-5xl`}>
                  Vice-Reitores
               </h2>
               <ul className="mt-10 border-t border-[#14213D]">
                  {viceReitores.map(vr => (
                     <li
                        key={vr.nome}
                        className="grid gap-3 border-b border-[#14213D]/25 py-8 md:grid-cols-[1.3fr_1fr] md:items-baseline md:gap-10"
                     >
                        <p className={`${serif} text-3xl leading-tight md:text-4xl`}>{vr.area}</p>
                        <div>
                           <h3 className="font-semibold">{vr.nome}</h3>
                           <p className="mt-1 text-sm text-[#4A5468]">{vr.cargo}</p>
                        </div>
                     </li>
                  ))}
               </ul>
            </div>
         </section>

         {/* Ligação final */}
         <section className="bg-[#14213D] text-white">
            <div
               className={`${container} flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center`}
            >
               <h2 className={`${serif} max-w-xl text-3xl md:text-4xl`}>
                  Conheça a nossa missão e valores
               </h2>
               <Link
                  to="/sobre"
                  className={`bg-white px-7 py-4 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#E9EDF4] ${focus}`}
               >
                  Sobre a Universidade
               </Link>
            </div>
         </section>
      </section>
   )
}

export default ViceChandelerPage;
export const Head: HeadFC = () => (
   <SEO title='Reitoria'
      description=' órgão de gestão superior da universidade: quem a dirige e com
   que compromisso.'
   />
)