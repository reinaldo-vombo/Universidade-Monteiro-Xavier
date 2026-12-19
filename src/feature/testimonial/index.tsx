
import React from 'react'

import { graphql, useStaticQuery } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import Quotes from "./quotes";

interface Testimonial {
   quote: string;
   name: string;
   designation: string;
   src: any
}

export const CircularTestimonials = () => {

   const data = useStaticQuery(graphql`
    query TestimonialsQuery {
      allMarkdownRemark(
        filter: {
          fileAbsolutePath: {
            regex: "/constants/data/testimonial/"
          }
        }
      ) {
        nodes {
          frontmatter {
            name
            quote
            designation
            src {
               childImageSharp {
                  gatsbyImageData(width: 600, height: 600, placeholder: BLURRED)
               }
            }
          }
          html
        }
      }
    }
  `);

   const testimonials: Testimonial[] = data.allMarkdownRemark.nodes.map((node: any) => ({
      quote: node.frontmatter.quote,
      name: node.frontmatter.name,
      designation: node.frontmatter.designation,
      src: getImage(node.frontmatter.src),
   }));

   return (
      <div className="container p-25">
         <div className="max-w-2xl space-y-3 mb-20">
            <h2 className="text-[clamp(3rem,9vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.035em] font-stretch-80%">
               Vozes do IMETRO
            </h2>
            <p className="mt-5 max-w-[40ch] text-xl leading-snug text-white/80">
               Conheça as experiências, histórias e opiniões de quem faz parte da nossa comunidade académica.
            </p>
         </div>
         <Quotes testimonials={testimonials} autoplay={true} />

      </div>
   );
};

export default CircularTestimonials;