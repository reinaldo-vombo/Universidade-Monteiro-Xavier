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
    key: 'exam-phases',
    path: '/exames-de-acesso/fases-dos-exames',
    template: 'exames-fase',
    fallback: { title: 'Fases dos exames' },
    // o template actual lê os campos directamente do context
    buildContext: (d) => ({ ...d.examPhases }),
  },
  {
    key: 'tuition',
    path: '/propinas',
    template: 'tutium',
    fallback: { title: 'Propinas' },
    buildContext: (d) => ({ sections: d.sections }),
  },
  {
    key: 'admission-setup',
    path: '/exames-de-acesso/set-up',
    template: 'registration-setup',
    fallback: { title: 'Inscrição para exames de acesso' },
    buildContext: (d) => ({ bulkFacultys: d.facultiesWithCourses }),
  },
  {
    key: 'events',
    path: '/eventos',
    template: 'eventes',
    fallback: { title: 'Eventos' },
  },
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
