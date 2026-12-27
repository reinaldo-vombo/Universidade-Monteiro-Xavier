import { IGatsbyImageData } from 'gatsby-plugin-image';

export type TContext = {
  pageContext: {
    meta: {
      title: string;
      description?: string;
    };
    location: string;
  };
};
export type Imagem = {
  childImageSharp: { gatsbyImageData: IGatsbyImageData } | null;
} | null;
