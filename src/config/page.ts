import { EVENTS } from '../constants/events';

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export interface PageMeta {
  title: string;
  description?: string;
  image?: string;
}

/** Substitui por interfaces reais quando as tiveres (Departamento, Curso, ...). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Entity = Record<string, any>;

/** Resultados já carregados, indexados pela chave do recurso. */
export type PortalData = Record<ResourceKey, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

/* ------------------------------------------------------------------ */
/* Recursos da API (cada um é pedido UMA vez por build)                */
/* ------------------------------------------------------------------ */

export const RESOURCES = {
  departments: { endpoint: '/academic-department', fallback: [] },
  faculties: { endpoint: '/academic-faculty', fallback: [] },
  courses: { endpoint: '/course', fallback: [] },
  examPhases: { endpoint: '/admission-exame/fases', fallback: {} },
  facultiesWithCourses: {
    endpoint: '/academic-faculty/with-courses',
    fallback: [],
  },
  sections: { endpoint: '/offered-course-section', fallback: [] },
} as const;

export type ResourceKey = keyof typeof RESOURCES;

/* ------------------------------------------------------------------ */
/* Páginas estáticas (uma página, contexto montado a partir dos dados) */
/* ------------------------------------------------------------------ */

export interface StaticPage {
  key: string;
  path: string;
  template: string; // ficheiro em src/templates (sem .tsx)
  fallback: PageMeta;
  buildContext?: (data: PortalData) => Record<string, unknown>;
}

export const STATIC_PAGES: StaticPage[] = [
  {
    key: 'sobre',
    path: '/sobre',
    template: 'about',
    fallback: { title: 'Sobre' },
  },
  {
    key: 'vida-no-campus',
    path: '/sobre/vida-no-campus',
    template: 'life-in-campus',
    fallback: { title: 'Vida no Campus' },
  },
  {
    key: 'localizacao',
    path: '/sobre/localizacao',
    template: 'location',
    fallback: { title: 'Localização' },
  },
  {
    key: 'equipa',
    path: '/sobre/equipa',
    template: 'team',
    fallback: { title: 'Equipa' },
  },
  {
    key: 'graduação',
    path: '/ensino/graduacao',
    template: 'undergraduate',
    fallback: { title: 'Graduação' },
  },
  {
    key: 'postgraduate',
    path: '/ensino/pos-graduacao',
    template: 'postgraduate',
    fallback: { title: 'Pos-graduação' },
  },
  {
    key: 'admissao',
    path: '/candidatura',
    template: 'admission',
    fallback: { title: 'Exames de Admissão' },
  },
  {
    key: 'incricao-exames-de-acesso',
    path: '/candidatura/inscricao-exames-de-acesso',
    template: 'admission-exame',
    fallback: { title: 'Incrições do exame de acesso' },
  },
  {
    key: 'lista-de-resultados',
    path: '/candidatura/lista-de-resultados',
    template: 'list-page',
    fallback: { title: 'Resultado dos exames' },
  },
  {
    key: 'exames-de-acesso-resultado',
    path: '/candidatura/resultado',
    template: 'exame-result',
    fallback: { title: 'Resultado dos exames' },
  },
  {
    key: 'alumni',
    path: '/sobre/alumni',
    template: 'alumni',
    fallback: { title: 'Alumni' },
  },
  // {
  //   key: 'Pos-graduação',
  //   path: '/pos-graduacao',
  //   template: 'postgraduate',
  //   fallback: { title: 'Pós-graduação' },
  // },
  // {
  //   key: 'noticias',
  //   path: '/noticias',
  //   template: 'news',
  //   fallback: { title: 'Notícias' },
  // },
  // {
  //   key: 'eventos',
  //   path: '/eventos',
  //   template: 'events',
  //   fallback: { title: 'Eventos' },
  // },
  // {
  //   key: 'exam-phases',
  //   path: '/exames-de-acesso/fases-dos-exames',
  //   template: 'exames-fase',
  //   fallback: { title: 'Fases dos exames' },
  //   // o template actual lê os campos directamente do context
  //   buildContext: (d) => ({ ...d.examPhases }),
  // },
  // {
  //   key: 'admission-setup',
  //   path: '/exames-de-acesso/set-up',
  //   template: 'registration-setup',
  //   fallback: { title: 'Inscrição para exames de acesso' },
  //   buildContext: (d) => ({ bulkFacultys: d.facultiesWithCourses }),
  // },
];

/* ------------------------------------------------------------------ */
/* Colecções (uma página por item)                                     */
/* ------------------------------------------------------------------ */

export interface Collection {
  key: string;
  basePath: string;
  template: string;
  items: (data: PortalData) => Entity[];
  idOf: (item: Entity) => string | number;
  titleOf: (item: Entity) => string;
  buildContext: (item: Entity, data: PortalData) => Record<string, unknown>;
}

export const COLLECTIONS: Collection[] = [
  {
    key: 'departments',
    basePath: '/departamentos',
    template: 'departments',
    items: (d) => d.departments,
    idOf: (dep) => dep.id,
    titleOf: (dep) => dep.name ?? 'Departamento', // ajusta ao campo real
    buildContext: (dep) => ({ departamento: dep }),
  },
  {
    key: 'faculties',
    basePath: '/unidades',
    template: 'academic-faculty',
    items: (d) => d.faculties,
    idOf: (u) => u.id,
    titleOf: (u) => u.name ?? 'Unidade orgânica',
    buildContext: (unidade, d) => ({
      unidade,
      departamentos: (d.departments as Entity[]).filter(
        (dep) => dep.academicFacultyId === unidade.id,
      ),
    }),
  },
  {
    key: 'courses',
    basePath: '/cursos',
    template: 'course',
    items: (d) => d.courses,
    idOf: (c) => c.id,
    titleOf: (c) => c.name ?? 'Curso',
    buildContext: (curso) => ({ curso }),
  },
  {
    key: 'events',
    basePath: '/evento',
    template: 'event-page',
    items: () => EVENTS as Entity[], // fonte local, não vem da API
    idOf: (e) => e.slug,
    titleOf: (e) => e.title ?? 'Evento',
    buildContext: (event) => ({ event }),
  },
];
