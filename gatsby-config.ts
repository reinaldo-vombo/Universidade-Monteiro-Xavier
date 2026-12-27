require('dotenv').config({
  path: `.env.${process.env.NODE_ENV}`,
});
import type { GatsbyConfig } from 'gatsby';

const config: GatsbyConfig = {
  siteMetadata: {
    title: `IMETRO`,
    description: `O Instituto Superior Politécnico Metropolitano de Angola (IMETRO) está localizado no Morro Bento, em Luanda, Angola. O IMETRO oferece uma variedade de cursos de licenciatura e pós-graduação`,
    siteUrl: `https://www.monteiroxavier.ao`,
    author: {
      name: `Reinaldo Vombo`,
      url: `https://reinaldo-vombo.vercel.app`,
    },
    social: {
      twitter: '@universidademx',
    },
    keywords: [
      'Universidade Monteiro Xavier',
      'universidade em Angola',
      'ensino superior Angola',
      'faculdades em Luanda',
      'Exame de Acesso',
      'cursos universitários',
      'licenciatura Angola',
      'instituição académica',
      'educação superior',
      'formação profissional',
      'universidade privada Angola',
    ],
    siteImage: `og.jpg`,
    category: 'Educação',
    metadataBase: `https://www.monteiroxavier.ao`,
  },
  // More easily incorporate content into your pages through automatic TypeScript type generation and better GraphQL IntelliSense.
  // If you use VSCode you can also use the GraphQL plugin
  // Learn more at: https://gatsby.dev/graphql-typegen
  graphqlTypegen: true,
  plugins: [
    'gatsby-plugin-postcss',
    'gatsby-plugin-offline',
    `gatsby-plugin-image`,
    // `gatsby-plugin-webpack-bundle-analyser-v2`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    {
      resolve: `gatsby-transformer-remark`,
      options: {},
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `pages`,
        path: `${__dirname}/src/pages/`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images/`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/src/constants/data`,
      },
    },
    {
      resolve: `gatsby-alias-imports`,
      options: {
        alias: {
          '@': `${__dirname}/src`,
          '@components': `${__dirname}/src/components`,
          '@constants': `${__dirname}/src/constants`,
          '@hooks': `${__dirname}/src/hooks`,
          '@pages': `${__dirname}/src/pages`,
          '@images': `${__dirname}/src/images`,
          '@styles': `${__dirname}/src/styles`,
          '@types': `${__dirname}/src/types`,
          '@utils': `${__dirname}/src/utils`,
          '@templates': `${__dirname}/src/templates`,
        },
      },
    },

    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Instituto Superior Politécnico Metropolitano de Angola`,
        short_name: `Imetro`,
        start_url: `/`,
        background_color: `#ffffff`,
        theme_color: `#ffffff`,
        display: `standalone`,
        // icon: `src/images/favicon/favicon.ico`,
        icons: [
          {
            src: `favicon/web-app-manifest-192x192.png`,
            sizes: `192x192`,
            type: `image/png`,
          },
          {
            src: `favicon/web-app-manifest-512x512.png`,
            sizes: `512x512`,
            type: `image/png`,
          },
          {
            src: `favicon/favicon-96x96.png`,
            sizes: `512x512`,
            type: `image/png`,
            purpose: `maskable`,
          },
        ],
      },
    },
    // {
    //   resolve: `gatsby-plugin-sitemap`,
    //   options: {
    //     query: `{
    //       allSitePage {
    //         nodes {
    //           path
    //         }
    //       }
    //     }`,
    //   },
    // },
    // {
    //   resolve: `gatsby-plugin-robots-txt`,
    //   options: {
    //     host: `https://www.monteiroxavier.ao`,
    //     sitemap: `https://www.monteiroxavier.ao/sitemap.xml`,
    //     policy: [{ userAgent: `*`, allow: `/` }],
    //   },
    // },
  ],
};

export default config;
