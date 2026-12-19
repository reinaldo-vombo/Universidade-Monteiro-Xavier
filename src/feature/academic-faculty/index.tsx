import React from 'react'
import { graphql, useStaticQuery } from 'gatsby'
import { Department, DepartmentList } from './department-list'

type QueryData = {
   allMarkdownRemark: {
      nodes: { html: string; frontmatter: Omit<Department, 'html'> }[]
   }
}

const AcademicFacultySection = () => {
   const data: QueryData = useStaticQuery(graphql`
      query DepartmentsQuery {
         allMarkdownRemark(
            filter: { fileAbsolutePath: { regex: "/constants/data/departamentos/" } }
            sort: { frontmatter: { order: ASC } }
         ) {
            nodes {
               html
               frontmatter {
                  title
                  acronym
                  slug
                  description
                  image {
                     childImageSharp {
                        gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP])
                     }
                  }
                  courses {
                     name
                     degree
                     image {
                        childImageSharp {
                           gatsbyImageData(width: 520, height: 360, placeholder: BLURRED, formats: [AUTO, WEBP])
                        }
                     }
                  }
               }
            }
         }
      }
   `)

   const departments: Department[] = data.allMarkdownRemark.nodes.map(({ html, frontmatter }) => ({
      ...frontmatter,
      courses: frontmatter.courses ?? [],
      html,
   }))

   return (
      <section
         aria-labelledby="departments-title"
         className="bg-[#E9EEFB] py-20 font-['Bricolage_Grotesque',system-ui,sans-serif] text-[#07123A] md:py-28"
      >
         <div className="container mx-auto px-5">
            <header className="mb-12 md:mb-16">
               <h2
                  id="departments-title"
                  className="text-[clamp(3rem,9vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.035em] font-stretch-80%"
               >
                  Departamentos
               </h2>
               <p className="mt-5 max-w-[40ch] text-xl leading-snug">
                  Escolha um departamento para conhecer os seus cursos.
               </p>
            </header>

            <DepartmentList departments={departments} />
         </div>
      </section>
   )
}

export default AcademicFacultySection