import React, { useRef, useState } from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { getImage } from 'gatsby-plugin-image';
import MembersOrbit, { TMember } from '@/components/ui/members-orbital';

const MembersSection = () => {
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
   const [activeId, setActiveId] = useState<string | null>(null);
   const orbit = useRef<HTMLDivElement>(null);

   const members: TMember[] = [...data.allMarkdownRemark.nodes]
      .sort((a: any, b: any) => (a.frontmatter.order ?? 99) - (b.frontmatter.order ?? 99))
      .flatMap((node: any) => {
         const { name, designation, department, email, photo } = node.frontmatter;
         const image = getImage(photo);
         // um membro sem foto não entra, para não partir a página
         if (!image) return [];
         return [{ id: node.id, name, role: designation, department, email, bio: node.excerpt, photo: image }];
      });

   if (members.length === 0) return null;

   const select = (id: string) => {
      setActiveId(id);
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      orbit.current?.scrollIntoView({ block: 'nearest', behavior: smooth ? 'smooth' : 'auto' });
   };

   return (
      <section aria-labelledby="membros-titulo" className="container mx-auto px-4 py-16 lg:py-28">
         <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr]">
            <header>
               <h2 id="membros-titulo" className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                  Quem conduz a universidade
               </h2>
               <p className="mt-5 max-w-md text-lg leading-relaxed">
                  Conheça os responsáveis pela direcção académica e científica. Escolha um nome ou uma fotografia para ver o perfil.
               </p>
            </header>

            <div ref={orbit} className="min-w-0 self-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
               <MembersOrbit members={members} title="Direcção" activeId={activeId} onActiveChange={setActiveId} />
            </div>

            <ul className="self-start border-t border-neutral-900">
               {members.map((member) => {
                  const current = member.id === activeId;
                  return (
                     <li key={member.id} className="border-b border-neutral-200">
                        <button
                           type="button"
                           aria-pressed={current}
                           onClick={() => select(member.id)}
                           className={`w-full px-3 py-4 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900 ${current ? 'bg-neutral-900 text-white' : ' hover:bg-neutral-100'
                              }`}
                        >
                           <span className="block text-lg font-semibold leading-snug">{member.name}</span>
                           <span className={`block text-sm ${current ? 'text-neutral-300' : 'text-neutral-600'}`}>
                              {member.role}
                           </span>
                        </button>
                     </li>
                  );
               })}
            </ul>
         </div>
      </section>
   );
};

export default MembersSection;