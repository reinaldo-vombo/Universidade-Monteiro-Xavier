import React from "react";
import { graphql, Link, type HeadProps, type PageProps } from "gatsby";
import { GatsbyImage, getImage, type IGatsbyImageData } from "gatsby-plugin-image";
import MasonryGallery from "@/components/masonry-image-grid";
import AssimentsSection from "@/feature/academic-faculty/assimemtes";
import PageHeader from "@/components/layout/banner";
import { SEO } from "@/components/seo/seo";

type Imagem = { childImageSharp: { gatsbyImageData: IGatsbyImageData } | null } | null;

type CursoDetalhe = {
   name: string;
   slug: string;
   degree: string;
   description: string;
   price: number | null;
   shifts: string[] | null;
   image: Imagem;
   professors: any[] | null;
   galery: Imagem[] | null;
};

type Data = {
   departamento: { frontmatter: { title: string; courses: CursoDetalhe[] } };
   cadeiras: { frontmatter: { subjects: any[] } } | null;
};

type Contexto = { departamento: string; curso: string };

export default function CursoPage({ data, pageContext }: PageProps<Data, Contexto>) {
   const { title, courses } = data.departamento.frontmatter;

   const curso = courses.find((c) => c.slug === pageContext.curso)!;
   const cadeiras = data.cadeiras?.frontmatter.subjects ?? [];
   const capa = curso.image?.childImageSharp?.gatsbyImageData;
   const fotos = (curso.galery ?? []).flatMap((f) =>
      f?.childImageSharp ? [f.childImageSharp.gatsbyImageData] : [],
   );

   const images = fotos.map((node, idx) => ({
      id: idx,
      alt: `lcc-${idx}`,
      image: node,
   }))

   const factos = [
      ["Grau", curso.degree],
      ["Turnos", curso.shifts?.join(" · ") ?? "A definir"],
      ["Propina mensal", curso.price == null ? "Sob consulta" : `${curso.price.toLocaleString("pt-PT")} Kz`],
   ];

   return (
      <section className="bg-white font-['Bricolage_Grotesque',system-ui,sans-serif] text-[#07123A]">
         <PageHeader title={`Licenciatura em ${title}`} />
         <div className="bg-[#07123A] text-white">
            <header className="mx-auto max-w-4xl px-5 pb-12 pt-16 text-center md:pt-24">
               <p className="mb-5 text-white/60">{title}</p>
               <h1 className="font-['Fraunces',serif] text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-tight">
                  {curso.name}
               </h1>
            </header>

            <div className="container mx-auto px-5">
               <div className="relative overflow-hidden rounded-3xl bg-[#1B2A5C]">
                  {capa && (
                     <GatsbyImage image={getImage(capa)!} alt={`Curso de ${curso.name}`} className="aspect-4/5 w-full sm:aspect-video" />
                  )}
                  <dl className={`${capa ? "absolute inset-x-0 bottom-0bg-linear-to-t from-[#07123A] to-transparent pt-24" : ""} flex flex-wrap gap-x-14 gap-y-4 p-6 md:px-10 md:pb-10`}>
                     {factos.map(([rotulo, valor]) => (
                        <div key={rotulo}>
                           <dt className="text-sm text-white/70">{rotulo}</dt>
                           <dd className="text-lg font-bold">{valor}</dd>
                        </div>
                     ))}
                  </dl>
               </div>
            </div>

            <section className="mx-auto max-w-4xl px-5 py-20 md:py-28">
               <h2 className="mb-5 font-semibold text-[#D9FF7A]">Sobre o curso</h2>
               <p className="font-['Fraunces',serif] text-2xl leading-snug md:text-4xl">{curso.description}</p>
            </section>
         </div>

         {/* <ProfessoresSection professores={curso.professors ?? []} /> */}
         <AssimentsSection key={curso.slug} cadeiras={cadeiras} />

         {/* Galeria */}
         {fotos.length > 0 && (
            <section className="bg-[#07123A] px-5 py-20 text-white md:py-28">
               <h2 className="mb-12 text-center font-['Fraunces',serif] text-5xl text-[#D9FF7A] md:text-7xl">
                  A vida no curso.
               </h2>
               <div className="container mx-auto">
                  <MasonryGallery images={images} title="LCC" />
               </div>
            </section>
         )}

         {/* Inscrição */}
         <aside className="m-3 flex flex-wrap items-center justify-center gap-8 rounded-2xl bg-[#E9EEFB] px-6 py-16">
            <p className="font-['Fraunces',serif] text-3xl md:text-5xl">As inscrições esperam por ti.</p>
            <Link to={`/inscricao?curso=${curso.slug}`} className="rounded-lg bg-[#07123A] px-6 py-4 font-bold text-white">
               Inscrever-me
            </Link>
         </aside>
      </section>
   );
}

export const query = graphql`
  query CursoPageQuery($departamento: String!, $curso: String!) {
    departamento: markdownRemark(frontmatter: { slug: { eq: $departamento } }) {
      frontmatter {
        title
        courses {
          name
          slug
          degree
          description
          price
          shifts
          image {
            childImageSharp {
              gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP])
            }
          }
          galery {
            childImageSharp {
              gatsbyImageData(width: 700, placeholder: BLURRED, formats: [AUTO, WEBP])
            }
          }
        }
      }
    }
    cadeiras: markdownRemark(
      fileAbsolutePath: { regex: "/constants/data/cadeiras/" }
      frontmatter: { course: { eq: $curso } }
    ) {
      frontmatter {
        subjects {
          name
          year
          semester
        }
      }
    }
  }
`;

export function Head({ data, pageContext }: HeadProps<Data, Contexto>) {
   const curso = data.departamento.frontmatter.courses.find((c) => c.slug === pageContext.curso);
   const title = curso?.name ?? "Curso";

   const description = `Conheça o curso de ${title} no Instituto Superior Metropolitano de Angola (IMETRO). Consulte informações sobre a formação académica, plano curricular, disciplinas e oportunidades profissionais.`;

   const keywords = [
      title,
      `Licenciatura em ${title}`,
      `${title} em Angola`,
      `Curso de ${title}`,
      "Ensino superior em Angola",
      "Formação universitária",
      "IMETRO",
      "Instituto Superior Metropolitano de Angola",
   ];
   return <SEO title={title} description={description} keyWords={keywords} />;
}