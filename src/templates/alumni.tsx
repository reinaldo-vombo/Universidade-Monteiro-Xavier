import React from 'react'
import PageHeader from '@/components/layout/banner'
import { graphql, HeadFC, Link, PageProps } from 'gatsby'
import { GatsbyImage, getImage, ImageDataLike } from 'gatsby-plugin-image';
import MasonryGallery from '@/components/masonry-image-grid';
import { SEO } from '@/components/seo/seo';

interface Picture {
   src: ImageDataLike
   alt: string
}
export interface AlumniContent {
   intro: { title: string; text: string; image: ImageDataLike; alt: string }
   stories: {
      title: string
      text: string
      panels: { title: string; lead: string; items: string[] }[]
      images: Picture[]
   }
   alumni: {
      title: string
      text: string
      people: { name: string; role: string; bio: string; photo: ImageDataLike; link: string }[]
   }
   gallery: { title: string; text: string; images: Picture[] }
   news: {
      eyebrow: string
      title: string
      author: { name: string; photo: ImageDataLike }
      posts: { title: string; date: string; image: ImageDataLike; link: string }[]
   }
}

interface Data {
   markdownRemark: { frontmatter: AlumniContent }
}
function Img({ image, alt, className = "" }: { image: ImageDataLike; alt: string; className?: string }) {
   const data = getImage(image)
   if (!data) return null
   return <GatsbyImage image={data} alt={alt} className={className} />
}

const heading = "font-serif text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
const body = "text-sm leading-7 text-slate-600"

export default function AlumniPage({ data }: PageProps<Data>) {

   const content = data.markdownRemark.frontmatter

   const images = content.gallery.images.map((img, index) => ({
      id: img.alt,
      image: img.src as ImageDataLike,
      alt: img.alt,
   }))
   return (
      <section className='bg-[#ffffff]'>
         <PageHeader title='Alumni' />
         <div className="container py-25">
            <div>
               <h2 className='font-serif text-3xl font-bold tracking-tight text-slate-900 md:text-4xl'>{content.intro.title}</h2>
               <p className='text-sm leading-7 text-slate-600 mt-4'>{content.intro.text}</p>
               <Img image={content.intro.image} alt={content.intro.alt} className="mt-8 aspect-4/3 w-full rounded-xl md:aspect-23/9" />
            </div>
            <section className={`pb-20 pt-10`}>
               <h2 className={heading}>{content.stories.title}</h2>
               <p className={`${body} mt-4`}>{content.stories.text}</p>

               <div className="mt-8 grid gap-5 lg:grid-cols-[3fr_2fr]">
                  <div className="space-y-5">
                     {content.stories.panels.map(panel => (
                        <details key={panel.title} open className="group overflow-hidden rounded-lg bg-white">
                           <summary className="flex cursor-pointer list-none items-center justify-between bg-[#0f4266] px-4 py-4 font-serif font-semibold text-white">
                              {panel.title}
                              <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
                           </summary>
                           <div className="p-5">
                              <p className="border-l-2 border-[#0f4266] pl-4 text-sm italic leading-7 text-slate-800">
                                 {panel.lead}
                              </p>
                              <ul className={`${body} mt-4 list-disc pl-8`}>
                                 {panel.items.map(item => <li key={item}>{item}</li>)}
                              </ul>
                           </div>
                        </details>
                     ))}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
                     {content.stories.images.map(picture => (
                        <Img key={picture.alt} image={picture.src} alt={picture.alt} className="h-64 w-full rounded-xl lg:h-full" />
                     ))}
                  </div>
               </div>
            </section>
            <section className="bg-white py-16">
               <div>
                  <h2 className={heading}>{content.alumni.title}</h2>
                  <p className={`${body} mt-4`}>{content.alumni.text}</p>

                  <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                     {content.alumni.people.map(person => (
                        <li key={person.name} className="group flex flex-col rounded-xl bg-[#f6f4ed] p-2">
                           <div className="overflow-hidden rounded-lg">
                              <Img
                                 image={person.photo}
                                 alt={`Retrato de ${person.name}`}
                                 className="aspect-7/6 w-full transition-transform duration-500 motion-safe:group-hover:scale-105"
                              />
                           </div>
                           <div className="flex flex-1 flex-col items-start px-3 py-5">
                              <h3 className="font-serif text-xl font-bold text-slate-900">{person.name}</h3>
                              <p className="mt-2 text-sm text-slate-600">{person.role}</p>
                              <p className={`${body} mb-5 mt-3`}>{person.bio}</p>
                              <Link
                                 to={person.link}
                                 aria-label={`Ver perfil de ${person.name}`}
                                 className="mt-auto rounded-full bg-[#0f4266] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-900"
                              >
                                 Ver perfil →
                              </Link>
                           </div>
                        </li>
                     ))}
                  </ul>
               </div>
            </section>
            <section className={`py-16`}>
               <div className="text-center">
                  <h2 className={heading}>{content.gallery.text}</h2>
                  <p className={`${body} mt-2`}>{content.gallery.text}</p>
               </div>
               <MasonryGallery images={images} />
            </section>
         </div>
      </section>
   )
}
export const Head: HeadFC = () => (
   <SEO
      title="Alumni — Antigos Estudantes"
      description="Descubra a comunidade Alumni da Universidade Monteiro Xavier. Mantenha-se ligado à universidade, partilhe experiências, conheça histórias de sucesso e acompanhe oportunidades para antigos estudantes."
      keyWords={[
         "Alumni",
         "Antigos estudantes",
         "Universidade Monteiro Xavier",
         "Graduados em Angola",
         "Comunidade universitária",
         "Networking académico",
         "Histórias de sucesso",
         "Antigos alunos universitários",
      ]}
   />
)
export const query = graphql`
  fragment AlumniImage on File {
    childImageSharp {
      gatsbyImageData(width: 800, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
    }
  }

  query AlumniPage {
    markdownRemark(frontmatter: { key: { eq: "alumni" } }) {
      frontmatter {
        intro {
          title
          text
          alt
          image {
            childImageSharp {
              gatsbyImageData(width: 1200, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
            }
          }
        }
        stories {
          title
          text
          panels { title lead items }
          images { alt src { ...AlumniImage } }
        }
        alumni {
          title
          text
          people { name role bio link photo { ...AlumniImage } }
        }
        gallery {
          title
          images { alt src { ...AlumniImage } }
        }
        
      }
    }
  }
`