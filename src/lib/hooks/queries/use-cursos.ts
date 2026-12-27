import { graphql, useStaticQuery } from 'gatsby';
import type { IGatsbyImageData } from 'gatsby-plugin-image';

export type Turno = 'Manhã' | 'Tarde' | 'Noite';

export type Curso = {
  name: string;
  slug: string;
  degree: string;
  description: string;
  price: number | null;
  shifts: Turno[] | null;
  image: {
    childImageSharp: { gatsbyImageData: IGatsbyImageData } | null;
  } | null;
  departamento: { title: string; acronym: string; slug: string };
};

type Query = {
  allMarkdownRemark: {
    nodes: {
      frontmatter: {
        title: string;
        acronym: string;
        slug: string;
        courses: Omit<Curso, 'departamento'>[] | null;
      };
    }[];
  };
};

export function useCursos(): Curso[] {
  const data = useStaticQuery<Query>(graphql`
    query CursosQuery {
      allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/constants/data/departamentos/" }
        }
        sort: { frontmatter: { order: ASC } }
      ) {
        nodes {
          frontmatter {
            title
            acronym
            slug
            courses {
              name
              slug
              degree
              description
              price
              shifts
              image {
                childImageSharp {
                  gatsbyImageData(
                    width: 800
                    aspectRatio: 1.5
                    placeholder: BLURRED
                  )
                }
              }
            }
          }
        }
      }
    }
  `);

  return data.allMarkdownRemark.nodes.flatMap(({ frontmatter }) => {
    const { courses, title, acronym, slug } = frontmatter;
    return (courses ?? []).map((curso) => ({
      ...curso,
      departamento: { title, acronym, slug },
    }));
  });
}
