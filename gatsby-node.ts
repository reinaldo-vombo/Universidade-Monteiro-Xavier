import path from 'path';
import type { GatsbyNode, Reporter } from 'gatsby';
import {
  COLLECTIONS,
  RESOURCES,
  STATIC_PAGES,
  type PageMeta,
  type PortalData,
  type ResourceKey,
} from './src/config/page';

const API = process.env.GATSBY_APP_API_BASE_URL;

/**
 * Se true, o build falha quando a API não responde.
 * Se false (default), usa o fallback do recurso e o build continua.
 */
const FAIL_ON_API_ERROR = process.env.FAIL_ON_API_ERROR === 'true';
const REQUEST_TIMEOUT_MS = 10_000;

type Resultado = {
  allMarkdownRemark: {
    nodes: {
      frontmatter: { slug: string; courses: { slug: string }[] | null };
    }[];
  };
};

const template = (name: string) => path.resolve(`./src/templates/${name}.tsx`);

/** GET com timeout real (o AbortController agora é passado ao fetch). */
async function fetchJSON<T>(endpoint: string): Promise<T> {
  if (!API) throw new Error('GATSBY_APP_API_BASE_URL não está definida');

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(`${API}${endpoint}`, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Request failed: ${res.status} ${res.statusText}`);
    }
    const json = await res.json();
    return (json.data ?? json) as T;
  } finally {
    clearTimeout(timeout);
  }
}

/** Fetch com error handling: devolve os dados ou o fallback do recurso. */
async function safeFetch<K extends ResourceKey>(
  key: K,
  reporter: Reporter,
): Promise<unknown> {
  const { endpoint, fallback } = RESOURCES[key];
  try {
    const data = await fetchJSON<unknown>(endpoint);
    reporter.info(`[api] ${key}: carregado no build`);
    return data ?? fallback;
  } catch (err) {
    const message =
      err instanceof Error
        ? err.name === 'AbortError'
          ? `timeout de ${REQUEST_TIMEOUT_MS}ms`
          : err.message
        : String(err);

    if (FAIL_ON_API_ERROR) {
      reporter.panicOnBuild(`[api] ${key} (${endpoint}): ${message}`);
    } else {
      reporter.warn(
        `[api] ${key} (${endpoint}): ${message}. A usar o fallback.`,
      );
    }
    return fallback;
  }
}

/** Carrega todos os recursos em paralelo, uma única vez por build. */
async function loadAll(reporter: Reporter): Promise<PortalData> {
  const keys = Object.keys(RESOURCES) as ResourceKey[];
  const values = await Promise.all(keys.map((k) => safeFetch(k, reporter)));
  return Object.fromEntries(keys.map((k, i) => [k, values[i]])) as PortalData;
}

let dataPromise: Promise<PortalData> | null = null;
const getData = (reporter: Reporter) => (dataPromise ??= loadAll(reporter));

/** Metadata para <Seo/> nos templates, via pageContext.meta. */
const meta = (fallback: PageMeta): PageMeta => ({ ...fallback });

export const onCreateWebpackConfig: GatsbyNode['onCreateWebpackConfig'] = ({
  actions,
}) => {
  actions.setWebpackConfig({
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@components': path.resolve(__dirname, 'src/components'),
        '@constants': path.resolve(__dirname, 'src/constants'),
        '@images': path.resolve(__dirname, 'src/images'),
        '@hooks': path.resolve(__dirname, 'src/hooks'),
        '@lib': path.resolve(__dirname, 'src/lib'),
        '@pages': path.resolve(__dirname, 'src/pages'),
        '@services': path.resolve(__dirname, 'src/services'),
        '@styles': path.resolve(__dirname, 'src/styles'),
        '@types': path.resolve(__dirname, 'src/types'),
        '@utils': path.resolve(__dirname, 'src/utils'),
        '@templates': path.resolve(__dirname, 'src/templates'),
      },
    },
  });
};

export const createSchemaCustomization: GatsbyNode['createSchemaCustomization'] =
  ({ actions }) => {
    actions.createTypes(`
      type MarkdownRemarkFrontmatter {
        title: String
        tab: String
        order: Int
        image: File @fileByRelativePath

        description: String
        slug: String
        banner: CampusBanner
        culture: CampusCulture
        stats: [CampusStat]
        gallery: CampusGallery
        sports: CampusSports

        hero: AboutHero
        growth: AboutGrowth
        collage: AboutCollage
        numbers: AboutNumbers
        features: [AboutFeature]
      }

      type MarkdownRemark implements Node {
        frontmatter: MarkdownRemarkFrontmatter
      }

       type AboutHero {
        title: String
        subtitle: String
        credit: String
        image: File @fileByRelativePath
      }
      type AboutGrowth {
        title: String
        paragraphs: [String]
        image: File @fileByRelativePath
      }
      type AboutCollage {
        credit: String
        images: [File] @fileByRelativePath
      }
      type AboutNumbers {
        title: String
        items: [AboutStatItem]
      }
      type AboutStatItem {
        icon: String
        from: Int
        value: Int
        suffix: String
        text: String
      }
      type AboutFeature {
        title: String
        text: String
        image: File @fileByRelativePath
      }

      type CampusBanner {
        title: String
        alt: String
        image: File @fileByRelativePath
      }
      type CampusCulture {
        title: String
        text: String
        cards: [CampusCard]
      }
      type CampusCard {
        title: String
        description: String
        image: File @fileByRelativePath
      }
      type CampusStat {
        value: Int
        label: String
        text: String
      }
      type CampusGallery {
        title: String
        images: [CampusImage]
      }
      type CampusSports {
        title: String
        text: String
        images: [CampusImage]
      }
      type CampusImage {
        alt: String
        image: File @fileByRelativePath
        src: File @fileByRelativePath
      }
    `);
  };

export const createPages: GatsbyNode['createPages'] = async ({
  actions,
  reporter,
  graphql,
}) => {
  const { createPage } = actions;
  const data = await getData(reporter);

  const results = await graphql<Resultado>(`
    {
      allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/constants/data/departamentos/" }
        }
      ) {
        nodes {
          frontmatter {
            slug
            courses {
              slug
            }
          }
        }
      }
    }
  `);

  for (const page of STATIC_PAGES) {
    createPage({
      path: page.path,
      component: template(page.template),
      context: {
        ...(page.buildContext?.(data) ?? {}),
        meta: meta(page.fallback),
        location: page.path,
      },
    });
  }
  if (results.errors || !results.data) {
    reporter.panicOnBuild('Erro ao carregar os cursos', results.errors);
    return;
  }

  const usados = new Set<string>();

  results.data.allMarkdownRemark.nodes.forEach(({ frontmatter }) => {
    (frontmatter.courses ?? []).forEach((curso) => {
      if (usados.has(curso.slug)) {
        reporter.panicOnBuild(`Slug de curso repetido: ${curso.slug}`);
        return;
      }
      usados.add(curso.slug);

      actions.createPage({
        path: `/ensino/curso/${curso.slug}/`,
        component: template('couse'),
        context: {
          departamento: frontmatter.slug,
          curso: curso.slug,
        },
      });
    });
  });
  // 2) Colecções: uma página por item
  // for (const col of COLLECTIONS) {
  //   const items = col.items(data) ?? [];

  //   for (const item of items) {
  //     createPage({
  //       path: `${col.basePath}/${col.idOf(item)}`,
  //       component: template(col.template),
  //       context: {
  //         ...col.buildContext(item, data),
  //         meta: meta({ title: col.titleOf(item) }),
  //       },
  //     });
  //   }

  //   reporter.info(`[pages] ${col.key}: ${items.length} página(s)`);
  // }

  // const courses = data.courses as Array<Record<string, unknown>>;
  // if (courses.length > 0) {
  //   createPage({
  //     path: '/exames/grade-curricular',
  //     component: template('curiclume-grade'),
  //     context: {
  //       curso: courses[courses.length - 1],
  //       meta: meta({ title: 'Grade curricular' }),
  //     },
  //   });
  // }
};
