// components/sections/AboutSection.tsx
import React from 'react'
import StickSection from '@/components/stick-section';
import { graphql, useStaticQuery } from 'gatsby';
import { getImage } from 'gatsby-plugin-image';

const SECTIONS = ['about', 'mission', 'vision', 'value'];
const AboutSection = () => {
  const data = useStaticQuery(graphql`
    query AboutSectionQuery {
      allMarkdownRemark(
        filter: {
          fileAbsolutePath: {
            regex: "/constants/data/sobre/(about|vision|value)\\.md$/"
          }
        }
      ) {
        nodes {
          frontmatter {
            title
            subtitle
            image {
              childImageSharp {
                gatsbyImageData(width: 800, placeholder: BLURRED, formats: [AUTO, WEBP])
              }
            }
          }
          excerpt(pruneLength: 260)
          fileAbsolutePath
        }
      }
    }
  `);

  const stickSections = SECTIONS.flatMap((section) => {
    const node = data.allMarkdownRemark.nodes.find((n: any) =>
      n.fileAbsolutePath.endsWith(`/${section}.md`)
    );

    // ignora secções cujo ficheiro .md ainda não existe
    if (!node) return [];

    const { title, subtitle, image } = node.frontmatter;

    return [{
      id: section,
      title,
      subTitle: subtitle,
      description: node.excerpt,
      image: getImage(image)!,
    }];
  });

  return (
    <div className="container py-25">
      <StickSection data={stickSections} />
    </div>
  )
}
export default AboutSection;

