import React from 'react'
import { TMember } from '@/components/ui/members-orbital';
import { graphql, HeadFC, useStaticQuery } from 'gatsby';
import { getImage } from 'gatsby-plugin-image';
import TeamCard from '@/feature/members/team-section';
import { SEO } from '@/components/seo/seo';
import PageHeader from '@/components/layout/banner';
import DescobreMore from '@/feature/campus/descobre-more';
import ClockDemo from '@/components/sections/cloxk';

export default function Team() {
   const data = useStaticQuery(graphql`
      query MembersSectionQuery {
         allMarkdownRemark(filter: { fileAbsolutePath: { regex: "/constants/data/membros/" } }) {
            nodes {
               id
               excerpt(pruneLength: 160)
               frontmatter {
                  name
                  designation
                  department
                  email
                  order
                  photo {
                     childImageSharp {
                        gatsbyImageData(width: 600, height: 600, placeholder: BLURRED)
                     }
                  }
               }
            }
         }
      }
      `);

   const members: TMember[] = [...data.allMarkdownRemark.nodes]
      .sort((a: any, b: any) => (a.frontmatter.order ?? 99) - (b.frontmatter.order ?? 99))
      .flatMap((node: any) => {
         const { name, designation, department, email, photo } = node.frontmatter;
         const image = getImage(photo);
         // um membro sem foto não entra, para não partir a página
         if (!image) return [];
         return [{ id: node.id, name, role: designation, department, email, bio: node.excerpt, photo: image }];
      });

   return (
      <section>
         <PageHeader title='Responsaveis do IMETRO' subTitle='Equipa' />
         <div className="container py-25 space-y-15">
            <div className='flex items-center'>
               <div>
                  <h2 className='text-[clamp(3rem,9vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.035em] font-stretch-80%'>Quem conduz a universidade</h2>
               </div>
               <div>
                  <p className='mt-5 max-w-[40ch] text-xl leading-snug text-white/80'>Conheça os responsáveis pela direcção académica e científica. Escolha um nome ou uma fotografia para ver o perfil.</p>
               </div>
            </div>
            <TeamCard teams={members} />
         </div>
         <DescobreMore />
      </section>
   )
}
export const Head: HeadFC = () => <SEO title='Equipa' />
