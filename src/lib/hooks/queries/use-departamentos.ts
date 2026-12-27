import { Imagem } from '@/types/global';
import { graphql, useStaticQuery } from 'gatsby';

export type Turno = 'Manhã' | 'Tarde' | 'Noite';
export type Course = {
  name: string;
  slug: string;
  degree: string;
  description: string;
  price: number | null;
  shifts: Turno[] | null;
  image: Imagem;
};

export type Department = {
  title: string;
  acronym: string;
  slug: string;
  description: string;
  image: Imagem;
  courses: Course[];
  html: string;
};

type QueryData = {
  allMarkdownRemark: {
    nodes: {
      html: string;
      frontmatter: Omit<Department, 'html' | 'courses'> & {
        courses: Course[] | null;
      };
    }[];
  };
};

export function useDepartamentos(): Department[] {
  const data = useStaticQuery<QueryData>(graphql`
    query DepartamentosQuery {
      allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/constants/data/departamentos/" }
        }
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
                gatsbyImageData(
                  layout: FULL_WIDTH
                  placeholder: BLURRED
                  formats: [AUTO, WEBP]
                )
              }
            }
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
                    aspectRatio: 1.45
                    placeholder: BLURRED
                    formats: [AUTO, WEBP]
                  )
                }
              }
            }
          }
        }
      }
    }
  `);

  return data.allMarkdownRemark.nodes.map(({ html, frontmatter }) => ({
    ...frontmatter,
    courses: frontmatter.courses ?? [],
    html,
  }));
}
