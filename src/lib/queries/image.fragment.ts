// src/queries/image.fragment.ts
import { graphql } from 'gatsby';

export const imageFields = graphql`
  fragment ImageFields on File {
    childImageSharp {
      gatsbyImageData(
        layout: FULL_WIDTH
        placeholder: BLURRED
        formats: [AUTO, WEBP]
      )
    }
  }
`;
