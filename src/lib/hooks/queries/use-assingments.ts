import { graphql, useStaticQuery } from 'gatsby';

export type Cadeira = { name: string; year: number; semester: number };

type QueryData = {
  allMarkdownRemark: {
    nodes: {
      frontmatter: { course: string; subjects: Cadeira[] | null };
    }[];
  };
};

export function useAssiments(curso: string): Cadeira[] {
  const data = useStaticQuery<QueryData>(graphql`
    query CadeirasQuery {
      allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/constants/data/cadeiras/" } }
      ) {
        nodes {
          frontmatter {
            course
            subjects {
              name
              year
              semester
            }
          }
        }
      }
    }
  `);
  return data.allMarkdownRemark.nodes
    .filter(({ frontmatter }) => frontmatter.course === curso)
    .flatMap(({ frontmatter }) => frontmatter.subjects ?? []);
}
