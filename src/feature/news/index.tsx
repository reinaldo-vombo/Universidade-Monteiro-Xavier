import React from 'react'
import { Link, graphql, useStaticQuery } from 'gatsby'
import { getSrc, type IGatsbyImageData } from 'gatsby-plugin-image'
import { ArrowRightIcon, CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MediaModal } from './media-modal'

type TNoticia = {
   id: string
   frontmatter: {
      title: string
      description: string
      slug: string
      author: string
      date?: string
      thumbnail: { childImageSharp: { gatsbyImageData: IGatsbyImageData } } | null
   }
}

type TQuery = { allMarkdownRemark: { nodes: TNoticia[] } }

const formatDate = (date?: string) =>
   date
      ? new Intl.DateTimeFormat('pt-AO', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date))
      : null

const NewsMeta = ({ author, date }: { author: string; date?: string }) => {
   const formatted = formatDate(date)
   return (
      <p className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
         {formatted ? (
            <span className="inline-flex items-center gap-1.5">
               <CalendarIcon className="size-3.5" />
               {formatted}
            </span>
         ) : null}
         <span>{author}</span>
      </p>
   )
}

const NewsFeatured = ({ post }: { post: TNoticia }) => {
   const { title, description, slug, author, date, thumbnail } = post.frontmatter
   const image = thumbnail?.childImageSharp.gatsbyImageData


   return (
      <article className="flex flex-col gap-5 lg:col-span-7">
         <div className="aspect-video">
            <MediaModal imgSrc={image} alt={title} />
         </div>
         <div className="space-y-3">
            <NewsMeta author={author} date={date} />
            <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
               <Link to={`/noticias/${slug}`} className="hover:underline underline-offset-4">
                  {title}
               </Link>
            </h3>
            <p className="text-muted-foreground line-clamp-3 max-w-2xl">{description}</p>
         </div>
         <Button asChild className="w-fit">
            <Link to={`/noticias/${slug}`}>Ler notícia</Link>
         </Button>
      </article>
   )
}

const NewsCompact = ({ post }: { post: TNoticia }) => {
   const { title, slug, author, date, thumbnail } = post.frontmatter
   const image = thumbnail?.childImageSharp.gatsbyImageData

   return (
      <article className="grid grid-cols-[7.5rem_1fr] gap-4 border-t py-5 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_1fr]">
         <div className="aspect-4/3">
            <MediaModal imgSrc={image} alt={title} />
         </div>
         <div className="flex min-w-0 flex-col justify-between gap-2">
            <h3 className="line-clamp-3 font-semibold leading-snug">
               <Link to={`/noticias/${slug}`} className="hover:underline underline-offset-4">
                  {title}
               </Link>
            </h3>
            <NewsMeta author={author} date={date} />
         </div>
      </article>
   )
}

const NewsSection = () => {
   const { allMarkdownRemark } = useStaticQuery<TQuery>(graphql`
      query NewsSectionQuery {
         allMarkdownRemark(
            filter: { fileAbsolutePath: { regex: "/constants/data/noticias/" } }
            sort: { frontmatter: { date: DESC } }
            limit: 4
         ) {
            nodes {
               id
               frontmatter {
                  title
                  description
                  slug
                  author
                  date
                  thumbnail {
                     childImageSharp {
                        gatsbyImageData(width: 1100, placeholder: BLURRED, formats: [AUTO, WEBP])
                     }
                  }
               }
            }
         }
      }
   `)

   const [featured, ...others] = allMarkdownRemark.nodes

   if (!featured) return null

   return (
      <section className="container mx-auto px-4 py-24 md:px-6 2xl:max-w-350">
         <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
               <h2 className="text-[clamp(3rem,9vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.035em] font-stretch-80%">Notícias do IMETRO</h2>
               <p className="mt-5 max-w-[40ch] text-xl leading-snug text-white/80">
                  Acompanhe os eventos, as atividades académicas e as novidades da nossa instituição.
               </p>
            </div>
            <Button variant="link" className="w-fit px-0 text-white" asChild>
               <Link to="/noticias">
                  Ver todas as notícias
                  <ArrowRightIcon className="ml-1 size-4" />
               </Link>
            </Button>
         </div>

         <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <NewsFeatured post={featured} />
            <div className="flex flex-col lg:col-span-5">
               {others.map((post) => (
                  <NewsCompact key={post.id} post={post} />
               ))}
            </div>
         </div>
      </section>
   )
}

export default NewsSection;