import { graphql, useStaticQuery } from 'gatsby'
import React from 'react'
import EventCards, { EventCard } from './event-cards'

type QueryData = {
   allMarkdownRemark: {
      nodes: { frontmatter: Omit<EventCard, 'id'> }[]
   }
}

const EventsSection = () => {
   const data: QueryData = useStaticQuery(graphql`
      query EventsQuery {
         allMarkdownRemark(
            filter: { fileAbsolutePath: { regex: "/constants/data/eventos/" } }
            sort: { frontmatter: { title: ASC } }
            limit: 4
         ) {
            nodes {
               frontmatter {
                  title
                  slug
                  description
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

   const events: EventCard[] = data.allMarkdownRemark.nodes.map(({ frontmatter }) => ({
      ...frontmatter,
      id: frontmatter.slug,
   }))

   return (
      <section
         aria-labelledby="events-title"
         className="bg-[#07123A] py-20 font-['Bricolage_Grotesque',system-ui,sans-serif] text-white md:py-28"
      >
         <div className="container mx-auto px-5">
            <header className="mb-12 md:mb-16">
               <h2
                  id="events-title"
                  className="text-[clamp(3rem,9vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.035em] font-stretch-80%"
               >
                  Eventos
               </h2>
               <p className="mt-5 max-w-[40ch] text-xl leading-snug text-white/80">
                  O que aconteceu na universidade: feiras, palestras e encontros.
               </p>
            </header>

            {events.length > 0 ? (
               <EventCards events={events} />
            ) : (
               <p className="text-lg text-white/70">Ainda não há eventos publicados.</p>
            )}
         </div>
      </section>
   )
}

export default EventsSection;