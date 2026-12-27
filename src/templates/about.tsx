import React from "react"
import { graphql, HeadFC, PageProps, useStaticQuery } from "gatsby"
import { motion } from "framer-motion"
import { CountUp, ImageReveal, ParallaxImage, Reveal, Stagger, StaggerItem, ease } from "../feature/about/motion"
import { ImageDataLike } from "gatsby-plugin-image"
import { SEO } from "@/components/seo/seo"
import { TContext } from "@/types/global"
import PageHeader from "@/components/layout/banner"

type Img = ImageDataLike // { childImageSharp: { gatsbyImageData } }

type Data = {
   markdownRemark: {
      frontmatter: {
         hero: { title: string; subtitle: string; credit: string; image: Img }
         growth: { title: string; paragraphs: string[]; image: Img }
         place: { title: string; paragraphs: string[]; note: string }
         collage: { credit: string; images: Img[] }
         numbers: { title: string; items: { icon: string; from: number; value: number; suffix: string; text: string }[] }
         building: { title: string; text: string }
         features: { title: string; text: string; image: Img }[]
         logos: { title: string; items: string[] }
         cta: { title: string; text: string; label: string; href: string }[]
      }
   }
}

const tile: Record<string, string> = {
   calendar: "bg-violet-100 text-violet-600",
   people: "bg-orange-100 text-orange-600",
   globe: "bg-emerald-100 text-emerald-600",
}

const Heading = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
   <h2 className={`font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.05] tracking-tight ${className}`}>
      {children}
   </h2>
)



export default function AboutPag({ pageContext }: TContext) {

   const data: Data = useStaticQuery(graphql`
    query AboutContent {
    markdownRemark(fileAbsolutePath: { regex: "/constants/data/about.md$/" }) {
      frontmatter {
        hero { title subtitle credit image { ...ImageFields } }
        growth { title paragraphs image { ...ImageFields } }
        place { title paragraphs note }
        collage { credit images { ...ImageFields } }
        numbers { title items { icon from value suffix text } }
        building { title text }
        features { title text image { ...ImageFields } }
        logos { title items }
        cta { title text label href }
      }
    }
  }
  `);
   const f = data.markdownRemark.frontmatter

   const [c1, c2, c3] = f.collage.images

   return (
      <section className="bg-[#FBFAF7] text-[#14130F] antialiased">
         <PageHeader title="Metropolitano de Angola" videoUrl="/videos/intro.mp4" videoPoster="/videos/intro.png" />
         <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 text-center">
            <Reveal>
               <h1 className="mx-auto max-w-xl font-display text-[clamp(2.4rem,5vw,3.75rem)] font-bold leading-none tracking-tight">
                  {f.hero.title}
               </h1>
            </Reveal>
            <Reveal delay={0.1}>
               <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-neutral-500">{f.hero.subtitle}</p>
            </Reveal>
            <Reveal delay={0.2} y={48} className="mt-12">
               <ParallaxImage image={f.hero.image} alt={f.hero.title} className="h-105 rounded-[28px]" />
               <p className="mt-3 text-[11px] text-neutral-400">{f.hero.credit}</p>
            </Reveal>
         </section>

         {/* GROWTH */}
         <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
            <div>
               <Reveal><Heading className="max-w-xs">{f.growth.title}</Heading></Reveal>
               <Stagger className="mt-6 space-y-4 text-sm leading-relaxed text-neutral-500">
                  {f.growth.paragraphs.map(p => <StaggerItem key={p}><p>{p}</p></StaggerItem>)}
               </Stagger>
            </div>
            <ImageReveal image={f.growth.image} alt="" className="aspect-[4/3.4] rounded-[28px]" />
         </section>

         {/* PLACE */}
         <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
            <div>
               <Reveal><Heading className="max-w-xs">{f.place.title}</Heading></Reveal>
               <Stagger className="mt-6 space-y-4 text-sm leading-relaxed text-neutral-500">
                  {f.place.paragraphs.map(p => <StaggerItem key={p}><p>{p}</p></StaggerItem>)}
               </Stagger>
            </div>
            <Reveal delay={0.15} className="md:mt-10">
               <div className="rounded-2xl bg-black/4 p-8 text-sm leading-relaxed text-neutral-600">{f.place.note}</div>
            </Reveal>
         </section>

         {/* COLLAGE */}
         <section className="mx-auto max-w-6xl px-6 py-16">
            <div className="relative h-130 sm:h-170">
               <ImageReveal image={c1} className="absolute left-0 top-0 h-[72%] w-[38%] rounded-[24px]" />
               <ImageReveal image={c2} delay={0.15} className="absolute right-0 top-[8%] h-[56%] w-[58%] rounded-[24px]" />
               <ImageReveal
                  image={c3}
                  delay={0.3}
                  className="absolute bottom-0 right-[8%] h-[40%] w-[36%] rounded-[24px] ring-8 ring-[#FBFAF7]"
               />
            </div>
            <p className="mt-3 text-[11px] text-neutral-400">{f.collage.credit}</p>
         </section>

         {/* STATS */}
         <section className="mx-auto max-w-6xl px-6 py-24">
            <Reveal><Heading className="max-w-sm">{f.numbers.title}</Heading></Reveal>
            <Stagger className="mt-10 grid gap-4 md:grid-cols-3" gap={0.15}>
               {f.numbers.items.map(s => (
                  <StaggerItem key={s.value}>
                     <motion.div
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.3, ease }}
                        className="h-full rounded-2xl bg-black/4 p-7"
                     >
                        <span className={`mb-6 grid h-9 w-9 place-items-center rounded-lg ${tile[s.icon]}`}>
                           <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="4" /></svg>
                        </span>
                        <p className="font-display text-4xl font-bold tracking-tight">
                           <CountUp from={s.from} to={s.value} suffix={s.suffix} />
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-neutral-500">{s.text}</p>
                     </motion.div>
                  </StaggerItem>
               ))}
            </Stagger>
         </section>

         {/* BUILDING */}
         <section className="mx-auto max-w-2xl px-6 py-24 text-center">
            <Reveal><Heading>{f.building.title}</Heading></Reveal>
            <Reveal delay={0.1}><p className="mt-5 text-sm leading-relaxed text-neutral-500">{f.building.text}</p></Reveal>
         </section>

         {/* FEATURES (alternating) */}
         {f.features.map((item, i) => (
            <section key={item.title} className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
               <div className={i % 2 ? "md:order-2" : ""}>
                  <Reveal><Heading className="max-w-[16rem]">{item.title}</Heading></Reveal>
                  <Reveal delay={0.1}><p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-500">{item.text}</p></Reveal>
               </div>
               <ImageReveal image={item.image} className={`aspect-[4/3.2] rounded-[28px] ${i % 2 ? "md:order-1" : ""}`} />
            </section>
         ))}

         {/* LOGOS */}
         <section className="mx-auto max-w-6xl px-6 py-24">
            <Reveal><p className="text-sm font-semibold">{f.logos.title}</p></Reveal>
            <Stagger className="mt-8 flex flex-wrap items-center justify-between gap-6 text-lg font-bold text-neutral-700" gap={0.08}>
               {f.logos.items.map(l => <StaggerItem key={l}><span className="opacity-70 transition hover:opacity-100">{l}</span></StaggerItem>)}
            </Stagger>
         </section>

         {/* CTA (dark) */}
         <section className="bg-[#14130F] py-20">
            <Stagger className="mx-auto grid max-w-6xl gap-4 px-6 md:grid-cols-2" gap={0.15}>
               {f.cta.map(c => (
                  <StaggerItem key={c.title}>
                     <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3, ease }} className="h-full rounded-2xl bg-white/5 p-8 text-white">
                        <span className="mb-6 block h-8 w-8 rounded-lg bg-emerald-500/20" />
                        <h3 className="font-display text-lg font-bold">{c.title}</h3>
                        <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/60">{c.text}</p>
                        <a href={c.href} className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold underline underline-offset-4">
                           {c.label}
                           <span className="transition-transform group-hover:translate-x-1">→</span>
                        </a>
                     </motion.div>
                  </StaggerItem>
               ))}
            </Stagger>
         </section>
      </section>
   )
}
export const Head = ({ pageContext }: TContext) => (
   <SEO title={pageContext.meta.title} />
)

