// src/templates/life-in-campus.tsx
import React, { useEffect, useRef, useState } from 'react'
import { graphql, HeadFC, useStaticQuery } from 'gatsby'
import { GatsbyImage, getImage, IGatsbyImageData } from 'gatsby-plugin-image'
import PageHeader from '@/components/layout/banner'
import { SEO } from '@/components/seo/seo'

/* ---------- Tipos ---------- */

type TImageNode = {
   childImageSharp: { gatsbyImageData: IGatsbyImageData } | null
} | null

type TImageItem = { alt: string | null; image: TImageNode }

type TCampusData = {
   title: string
   description: string
   banner: { title: string; alt: string; image: TImageNode }
   culture: {
      title: string
      text: string
      cards: { title: string; description: string; image: TImageNode }[]
   }
   stats: { value: number; label: string; text: string }[]
   gallery: { title: string; images: TImageItem[] }
   sports: { title: string; text: string; images: TImageItem[] }
}

type TCampusQuery = { markdownRemark: { frontmatter: TCampusData } | null }

/* ---------- Dados ---------- */

const useCampusData = () => {
   const { markdownRemark } = useStaticQuery<TCampusQuery>(graphql`
    query CampusDataQuery {
      markdownRemark(frontmatter: { slug: { eq: "vida-no-campus" } }) {
        frontmatter {
          title
          description
          banner {
            title
            alt
            image {
              childImageSharp {
                gatsbyImageData(width: 1200, height: 1500, placeholder: BLURRED, formats: [AUTO, WEBP])
              }
            }
          }
          culture {
            title
            text
            cards {
              title
              description
              image {
                childImageSharp {
                  gatsbyImageData(width: 780, height: 540, placeholder: BLURRED, formats: [AUTO, WEBP])
                }
              }
            }
          }
          stats {
            value
            label
            text
          }
          gallery {
            title
            images {
              alt
              image {
                childImageSharp {
                  gatsbyImageData(width: 1000, height: 1000, placeholder: BLURRED, formats: [AUTO, WEBP])
                }
              }
            }
          }
          sports {
            title
            text
            images {
              alt
              image {
                childImageSharp {
                  gatsbyImageData(width: 700, height: 875, placeholder: BLURRED, formats: [AUTO, WEBP])
                }
              }
            }
          }
        }
      }
    }
  `)
   return markdownRemark?.frontmatter ?? null
}

/* ---------- Contador animado ---------- */

const CountUp = ({ to, duration = 1400 }: { to: number; duration?: number }) => {
   const ref = useRef<HTMLSpanElement>(null)
   const [value, setValue] = useState(0)

   useEffect(() => {
      const el = ref.current
      if (!el) return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
         setValue(to)
         return
      }

      let raf = 0
      const io = new IntersectionObserver(
         ([entry]) => {
            if (!entry.isIntersecting) return
            io.disconnect()
            const start = performance.now()
            const tick = (now: number) => {
               const p = Math.min((now - start) / duration, 1)
               setValue(Math.round((1 - Math.pow(1 - p, 3)) * to))
               if (p < 1) raf = requestAnimationFrame(tick)
            }
            raf = requestAnimationFrame(tick)
         },
         { threshold: 0.4 }
      )
      io.observe(el)
      return () => {
         io.disconnect()
         cancelAnimationFrame(raf)
      }
   }, [to, duration])

   return <span ref={ref}>{value}</span>
}

/* ---------- Imagem segura ---------- */

const Img = ({
   node,
   alt,
   className,
}: {
   node: TImageNode
   alt: string
   className?: string
}) => {
   const img = node ? getImage(node as any) : undefined


   if (!img) return <div aria-hidden="true" className="h-full w-full bg-[#ebe4d6]" />
   return (
      <GatsbyImage
         image={img}
         alt={alt}
         objectFit="cover"
         className={className}
         style={{ width: '100%', height: '100%' }}
      />
   )
}

/* ---------- Classes reutilizáveis ---------- */

const serif = '[font-family:Fraunces,Georgia,serif]'
const padX = 'px-[clamp(20px,6vw,96px)]'
const section = `mx-auto max-w-[1440px] ${padX} py-[clamp(56px,8vw,120px)]`
const h2 = `${serif} text-[length:clamp(36px,5vw,72px)] font-medium leading-none tracking-[-0.02em]`
const lead = 'max-w-[56ch] text-lg leading-relaxed text-[#5b6577]'
const index = `${serif} text-lg italic text-[#e4572e]`

/* ---------- Componente ---------- */

const LifeInCampus = () => {
   const data = useCampusData()
   if (!data) return null

   const { title, description, banner, culture, stats, gallery, sports } = data

   return (
      <section className="overflow-x-clip">
         <PageHeader title='Vida no Campus' />
         {/* HERO */}
         <section
            className={`mx-auto grid max-w-360 items-center gap-[clamp(32px,6vw,96px)] ${padX} pb-[clamp(48px,7vw,96px)] pt-[clamp(48px,9vw,128px)] lg:grid-cols-[1.1fr_0.9fr]`}
         >
            <div>
               <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#e4572e] before:block before:h-px before:w-10 before:bg-current">
                  {banner.title}
               </p>
               <h1
                  className={`${serif} mb-7 mt-6 text-balance text-[clamp(52px,9vw,132px)] font-medium leading-[0.92] tracking-[-0.03em]`}
               >
                  {title}
               </h1>
               <p className="max-w-[46ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-[#5b6577]">
                  {description}
               </p>
            </div>

            <figure className="relative isolate mx-auto w-full max-w-110 lg:max-w-none">
               <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 translate-x-4.5 translate-y-4.5 rounded-t-[999px] rounded-b-3xl border border-[#0f1b2d]"
               />
               <div className="aspect-4/5 overflow-hidden rounded-t-[999px] rounded-b-3xl bg-[#ebe4d6]">
                  <Img node={banner.image} alt={banner.alt} />
               </div>
               <figcaption className="absolute bottom-10 left-2 -rotate-[4deg] bg-[#e4572e] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-white sm:-left-5">
                  IMETRO · Campus
               </figcaption>
            </figure>
         </section>

         {/* ARTES E CULTURA */}
         <section className={section}>
            <header className="mb-[clamp(36px,5vw,72px)] grid grid-cols-1 items-baseline gap-x-6 gap-y-4 sm:grid-cols-[auto_1fr]">
               <span className={index}>01</span>
               <h2 className={h2}>{culture.title}</h2>
               <p className={`${lead} sm:col-start-2`}>{culture.text}</p>
            </header>

            <div className="grid items-start gap-[clamp(20px,3vw,48px)] lg:grid-cols-3">
               {culture.cards.map((card, i) => (
                  <article
                     key={card.title}
                     className={`group ${i === 1 ? 'lg:mt-14' : ''} ${i === 2 ? 'lg:mt-28' : ''}`}
                  >
                     <div className="aspect-13/9 overflow-hidden rounded bg-[#ebe4d6]">
                        <Img
                           node={card.image}
                           alt={card.title}
                           className="transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105 motion-reduce:transition-none"
                        />
                     </div>
                     <h3 className={`${serif} mb-2.5 mt-5 text-[26px] font-medium`}>{card.title}</h3>
                     <p className="max-w-[38ch] leading-relaxed text-[#5b6577]">{card.description}</p>
                  </article>
               ))}
            </div>
         </section>

         {/* NÚMEROS */}
         <section
            aria-label="O campus em números"
            className={`bg-[#0f1b2d] py-[clamp(56px,8vw,112px)] text-[#f4efe6] ${padX}`}
         >
            <ul className="mx-auto grid max-w-360 grid-cols-2 gap-y-10 lg:grid-cols-4">
               {stats.map((s) => (
                  <li
                     key={s.label}
                     className="flex flex-col gap-2.5 border-l border-[#f4efe6]/20 px-[clamp(16px,2.5vw,40px)] first:border-l-0 first:pl-0 max-lg:odd:border-l-0 max-lg:odd:pl-0"
                  >
                     <span
                        className={`${serif} text-[clamp(56px,7vw,104px)] leading-none tracking-[-0.03em] tabular-nums`}
                     >
                        <CountUp to={s.value} />
                        <sup className="ml-1 align-top text-[0.4em] text-[#e4572e]">+</sup>
                     </span>
                     <span className="text-[13px] font-semibold uppercase tracking-[0.14em]">
                        {s.label}
                     </span>
                     <span className="max-w-[26ch] text-[15px] leading-relaxed text-[#f4efe6]/65">
                        {s.text}
                     </span>
                  </li>
               ))}
            </ul>
         </section>

         {/* GALERIA */}
         <section className={section}>
            <header className="mb-[clamp(36px,5vw,72px)] grid grid-cols-1 items-baseline gap-x-6 gap-y-4 sm:grid-cols-[auto_1fr]">
               <span className={index}>02</span>
               <h2 className={h2}>{gallery.title}</h2>
            </header>

            <div className="grid grid-cols-1 gap-[clamp(12px,1.6vw,24px)] sm:auto-rows-[minmax(220px,26vw)] sm:grid-cols-[1.3fr_1fr]">
               {gallery.images.map((item, i) => (
                  <div
                     key={i}
                     className={`aspect-4/3 overflow-hidden rounded bg-[#ebe4d6] sm:aspect-auto ${i === 0
                        ? 'aspect-square sm:row-span-2 sm:rounded-[4px_160px_4px_4px]'
                        : ''
                        } ${i === 2 ? 'sm:rounded-[4px_4px_4px_120px]' : ''}`}
                  >
                     <Img node={item.image} alt={item.alt ?? gallery.title} />
                  </div>
               ))}
            </div>
         </section>

         {/* DESPORTO */}
         <section className={`${section} grid items-start gap-[clamp(32px,6vw,96px)] lg:grid-cols-[0.8fr_1.2fr]`}>
            <div className="grid gap-4 lg:sticky lg:top-12">
               <span className={index}>03</span>
               <h2 className={h2}>{sports.title}</h2>
               <p className={lead}>{sports.text}</p>
            </div>

            <div className="grid grid-cols-2 gap-[clamp(12px,1.6vw,24px)]">
               {sports.images.map((item, i) => (
                  <div
                     key={i}
                     className={`aspect-4/5 overflow-hidden rounded bg-[#ebe4d6] ${i === 1 || i === 3 ? 'sm:mt-12' : ''
                        } ${i === 0 ? 'rounded-[120px_4px_4px_4px]' : ''} ${i === 3 ? 'rounded-[4px_4px_120px_4px]' : ''
                        }`}
                  >
                     <Img node={item.image} alt={item.alt ?? sports.title} />
                  </div>
               ))}
            </div>
         </section>

         <footer className={`${serif} px-5 pb-16 pt-10 text-center text-lg italic text-[#5b6577]`}>
            <p>IMETRO – A Marca da Educação.</p>
         </footer>
      </section>
   )
}

export default LifeInCampus
export const Head: HeadFC = () => {
   const data = useCampusData()

   return (
      <SEO
         title={`${data?.title ?? 'Vida no campus'}`}
         description={
            data?.description ??
            'Clubes, eventos culturais, desporto e convívio: descubra a vida no campus do IMETRO.'
         }
         keyWords={[
            'vida no campus',
            'IMETRO',
            'clubes estudantis',
            'eventos culturais',
            'desporto universitário',
            'associações de estudantes',
            'ensino superior Angola',
         ]}
      />
   )
}