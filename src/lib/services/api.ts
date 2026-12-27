import { BadRequestError } from '../../error/costume-errors';
import {
  OfferedCourse,
  TAcademicFaculty,
  TAdmitionExame,
  TAdmitionExameFase,
  TBankAccounte,
  TBulkAcademicFaculty,
  TCourse,
  TDepartemant,
  TSiglePayment,
} from '../../types';
import { fetchJSON } from './fetch';

// lib/api.ts
const BASE_URL = process.env.GATSBY_APP_API_BASE_URL;

export const api = {
  departamentos: {
    list: async (): Promise<TDepartemant[]> => {
      const result = await fetchJSON('/academic-department');
      return result;
    },

    byId: async (id: string): Promise<TDepartemant> => {
      const res = await fetch(`${BASE_URL}/academic-department/${id}`);
      if (!res.ok) {
        throw new Error('Erro na API');
      }
      const result = await res.json();
      return result.data;
    },

    byFaculty: async (params?: {
      academicFacultyId?: string;
    }): Promise<any> => {
      const qs = new URLSearchParams();
      if (params?.academicFacultyId)
        qs.set('academicFacultyId', params.academicFacultyId);
      const query = qs.toString() ? `?${qs}` : '';
      const res = await fetch(`${BASE_URL}/academic-department${query}`);
      if (!res.ok) {
        throw new Error('Erro na API');
      }
      const result = await res.json();
      return result.data;
    },
  },
  unidades: {
    list: async (): Promise<TAcademicFaculty[]> => {
      const res = await fetch(`${BASE_URL}/academic-faculty`);

      if (!res.ok) {
        throw new Error('Erro na API');
      }
      const result = await res.json();
      return result.data;
    },
    // list: (): Promise<TAcademicFaculty[]> =>
    //   fetch(`${BASE_URL}/academic-faculty`).then((r) => r.json()),
    withCourse: async (): Promise<TBulkAcademicFaculty[]> => {
      const res = await fetch(`${BASE_URL}/academic-faculty/with-courses`);
      if (!res.ok) {
        throw new Error('Erro na API');
      }
      const result = await res.json();
      return result.data;
    },
    byId: async (id: string): Promise<TAcademicFaculty> => {
      const res = await fetch(`${BASE_URL}/academic-faculty/${id}`);
      if (!res.ok) {
        throw new Error('Erro na API');
      }
      const result = await res.json();
      return result.data;
    },
  },
  cursos: {
    list: (): Promise<TCourse[]> =>
      fetch(`${BASE_URL}/course`).then((r) => r.json()),
    byId: (slug: string): Promise<TCourse> =>
      fetch(`${BASE_URL}/course/${slug}`).then((r) => r.json()),
  },
  exames: {
    registos: async (params?: {
      exameId?: string;
      search?: string;
      passed?: boolean | null;
      page?: number;
      limit?: number;
    }) => {
      const qs = new URLSearchParams();
      if (params?.exameId) qs.set('exameId', params.exameId);
      if (params?.search) qs.set('search', params.search);
      if (params?.passed !== null && params?.passed !== undefined)
        qs.set('passed', String(params.passed));
      const query = qs.toString() ? `?${qs}` : '';
      qs.set('page', String(params?.page ?? 1));
      qs.set('limit', String(params?.limit ?? 25));
      const res = await fetch(`${BASE_URL}/admission-exame/candidates${query}`);

      if (!res.ok) {
        throw new Error('Erro na API');
      }
      const result = await res.json();

      return result;
      // return fetchJSON(`/admission-exame/cadidates${query}`);
    },
    byExameId: async (
      exameId: string,
      signal?: AbortSignal,
    ): Promise<TAdmitionExame> => {
      const res = await fetch(
        `${BASE_URL}/admission-exame/candidates/${exameId}`,
        { signal },
      );

      if (!res.ok) {
        throw new Error('Erro na API');
      }
      const result = await res.json();

      return result.data;
    },
    fases: (): Promise<TAdmitionExameFase> =>
      fetch(`${BASE_URL}/admission-exame/fases`).then((r) => r.json()),
  },
  contas: {
    all: async (): Promise<TBankAccounte[]> => {
      const res = await fetch(`${BASE_URL}/bank-accountes`);

      if (!res.ok) {
        throw new Error('Erro na API');
      }
      const result = await res.json();

      return result.data;
    },
  },
  pagamentos: {
    byId: async (canditateId: string): Promise<TSiglePayment> => {
      const res = await fetch(
        `${BASE_URL}/payment/admition-exame/${canditateId}`,
      );

      if (!res.ok) {
        throw new Error('Erro na API');
      }
      const result = await res.json();

      return result.data;
    },
  },
  cadeiras: {
    all: async (): Promise<OfferedCourse> => {
      const res = await fetch(`${BASE_URL}/offered-course`);

      if (!res.ok) {
        throw new BadRequestError('Ocorreu um ao buscar os dados da API');
      }
      const result = await res.json();

      return result.data;
    },
  },
  student: {
    register: async (data: any) => {
      const res = await fetchJSON('/student', 'POST', data);
      return res;
    },
  },
};
