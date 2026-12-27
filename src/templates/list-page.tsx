import React, { useState } from 'react'
import { AdmissionHeader } from '@/components/layout/admission-header'
import { TAdmitionExame } from '@/types'
import { HeadFC } from 'gatsby'
import { SEO } from '@/components/seo/seo'



const PAGE_SIZE = 20
export type PublicResult = Pick<
   TAdmitionExame,
   'id' | 'firstName' | 'middleName' | 'lastName' | 'academicFalcultyId' | 'exameResults' | 'passed' | 'fase'
>

const getFullName = (r: PublicResult) =>
   [r.firstName, r.middleName, r.lastName].filter(Boolean).join(' ')

// pesquisa sem distinguir acentos nem maiúsculas
const normalize = (text: string) =>
   text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

const control =
   'w-full rounded-md border border-[#071A3D]/25 bg-white px-3 py-3 text-[#071A3D] focus:outline-2 focus:outline-[#F2B21B]'

const initialFilters = { search: '', facultyId: '', phase: '', result: '', order: 'name' }

type Props = { results: PublicResult[]; faculties: any[] }

export default function ResultsListPage({ results, faculties }: Props) {
   const data = results ? results : EXAMES
   const [filters, setFilters] = useState(initialFilters)
   const [page, setPage] = useState(1)

   const updateFilter = (key: keyof typeof initialFilters, value: string) => {
      setFilters((current) => ({ ...current, [key]: value }))
      setPage(1)
   }

   const phases = [...new Set(data.map((r) => r.fase.name))].sort()
   // const getFacultyName = (id: string) => faculties.find((f) => f.id === id)?.name ?? 'Por definir'

   const filtered = data
      .filter(
         (r) =>
            normalize(getFullName(r)).includes(normalize(filters.search)) &&
            (!filters.facultyId || r.academicFalcultyId === filters.facultyId) &&
            (!filters.phase || r.fase.name === filters.phase) &&
            (!filters.result || String(r.passed) === filters.result),
      )
      .sort((a, b) =>
         filters.order === 'grade'
            ? b.exameResults - a.exameResults
            : getFullName(a).localeCompare(getFullName(b), 'pt'),
      )

   const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
   const currentPage = Math.min(page, totalPages)
   const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
   const admitted = filtered.filter((r) => r.passed).length

   const pageButton =
      'rounded-md border border-[#071A3D]/25 px-4 py-2 font-semibold hover:bg-[#071A3D] hover:text-white disabled:pointer-events-none disabled:opacity-35'

   return (
      <main className="min-h-screen bg-[#EEF2F8] pb-20">
         <AdmissionHeader
            title="Lista de resultados"
            description="Procure pelo nome ou filtre por faculdade, fase e resultado."
            linkHref="/candidatura/resultado"
            linkLabel="Consultar o meu"
         />

         <section className="mx-auto -mt-16 max-w-5xl px-5">
            <div className="overflow-hidden rounded-xl border-t-8 border-[#F2B21B] bg-white text-[#071A3D] shadow-xl shadow-[#071A3D]/10">
               <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1fr_1fr_1fr]">
                  <input
                     type="search"
                     aria-label="Pesquisar por nome"
                     placeholder="Nome do candidato"
                     value={filters.search}
                     onChange={(e) => updateFilter('search', e.target.value)}
                     className={control}
                  />
                  {/* <select aria-label="Faculdade" value={filters.facultyId} onChange={(e) => updateFilter('facultyId', e.target.value)} className={control}>
                     <option value="">Todas as faculdades</option>
                     {faculties.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </select> */}
                  <select aria-label="Fase" value={filters.phase} onChange={(e) => updateFilter('phase', e.target.value)} className={control}>
                     <option value="">Todas as fases</option>
                     {phases.map((name) => <option key={name}>{name}</option>)}
                  </select>
                  <select aria-label="Resultado" value={filters.result} onChange={(e) => updateFilter('result', e.target.value)} className={control}>
                     <option value="">Todos</option>
                     <option value="true">Admitidos</option>
                     <option value="false">Não admitidos</option>
                  </select>
                  <select aria-label="Ordenar por" value={filters.order} onChange={(e) => updateFilter('order', e.target.value)} className={control}>
                     <option value="name">Nome (A-Z)</option>
                     <option value="grade">Maior nota</option>
                  </select>
               </div>

               <div className="flex flex-wrap items-center justify-between gap-2 px-5 pb-4 text-sm">
                  <p aria-live="polite">
                     <strong>{filtered.length}</strong> candidatos, <strong>{admitted}</strong> admitidos
                  </p>
                  <button type="button" onClick={() => { setFilters(initialFilters); setPage(1) }} className="font-semibold underline underline-offset-4">
                     Limpar filtros
                  </button>
               </div>

               <table className="w-full text-left">
                  <thead className="bg-[#071A3D] text-sm text-white">
                     <tr>
                        <th scope="col" className="px-5 py-3">Candidato</th>
                        <th scope="col" className="hidden px-4 py-3 md:table-cell">Faculdade</th>
                        <th scope="col" className="hidden px-4 py-3 md:table-cell">Fase</th>
                        <th scope="col" className="px-3 py-3 text-right">Nota</th>
                        <th scope="col" className="px-5 py-3">Resultado</th>
                     </tr>
                  </thead>
                  <tbody>
                     {visible.map((r) => (
                        <tr key={r.id} className="border-b border-[#071A3D]/10 even:bg-[#F7F9FC]">
                           <td className="px-5 py-4 font-semibold">
                              {getFullName(r)}
                              <span className="block text-sm font-normal text-[#071A3D]/65 md:hidden">
                                 ({r.fase.name})
                              </span>
                           </td>
                           <td className="hidden px-4 py-4 md:table-cell">f</td>
                           <td className="hidden px-4 py-4 md:table-cell">{r.fase.name}</td>
                           <td className="px-3 py-4 text-right text-xl font-bold tabular-nums">
                              {r.exameResults.toLocaleString('pt-PT')}
                           </td>
                           <td className="px-5 py-4">
                              <span className={`inline-block rounded-md px-2.5 py-1 text-sm font-semibold ${r.passed ? 'bg-[#E3F4EA] text-[#0F6B45]' : 'bg-[#FCE9E9] text-[#9B2C2C]'}`}>
                                 {r.passed ? 'Admitido' : 'Não admitido'}
                              </span>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>

               {filtered.length === 0 && (
                  <p className="p-10 text-center">
                     {results.length === 0
                        ? 'Ainda não há resultados publicados.'
                        : 'Nenhum candidato corresponde aos filtros. Limpe os filtros para ver a lista.'}
                  </p>
               )}

               <div className="flex items-center justify-between gap-3 p-5 text-sm">
                  <button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className={pageButton}>Anterior</button>
                  <span>Página {currentPage} de {totalPages}</span>
                  <button type="button" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)} className={pageButton}>Seguinte</button>
               </div>
            </div>
         </section>
      </main>
   )
}
export const Head: HeadFC = () => <SEO title='Lista dos resultados' keyWords={['Exame de acesso', 'Listas', 'Inscrições do exame de acesso', 'IMETRO']} />
const EXAMES = [
   {
      "id": "adm-001",
      "firstName": "João",
      "middleName": "Pedro",
      "lastName": "Manuel",
      "exameId": "EXM-2026-001",
      "biNumber": "006123456LA045",
      "status": "APPROVED",
      "gradeDeclarationUrl": "https://example.com/documentos/resultado-001.pdf",
      "exameDate": "2026-01-15T09:00:00.000Z",
      "building": "Bloco A",
      "room": "Sala 101",
      "phoneNumber": "+244923456789",
      "attemptNumber": 1,
      "academicFalcultyId": "fac-001",
      "email": "joao.manuel@example.com",
      "paymentAmoute": 15000,
      "exameResults": 16.5,
      "passed": true,
      "fase": {
         "name": "1.ª Fase"
      },
      "ExamePayment": [
         {
            "id": "pay-001",
            "amount": 15000,
            "status": "PAID",
            "createdAt": "2026-01-10T10:30:00.000Z"
         }
      ]
   },
   {
      "id": "adm-002",
      "firstName": "Maria",
      "middleName": "Fernanda",
      "lastName": "Domingos",
      "exameId": "EXM-2026-002",
      "biNumber": "007234567LA046",
      "status": "PENDING",
      "gradeDeclarationUrl": "",
      "exameDate": "2026-01-15T11:00:00.000Z",
      "building": "Bloco B",
      "room": "Sala 204",
      "phoneNumber": "+244934567890",
      "attemptNumber": 1,
      "academicFalcultyId": "fac-002",
      "email": "maria.domingos@example.com",
      "paymentAmoute": 15000,
      "exameResults": 0,
      "passed": false,
      "fase": {
         "name": "1.ª Fase"
      },
      "ExamePayment": [
         {
            "id": "pay-002",
            "amount": 15000,
            "status": "PENDING",
            "createdAt": "2026-01-11T14:20:00.000Z"
         }
      ]
   },
   {
      "id": "adm-003",
      "firstName": "Carlos",
      "middleName": "André",
      "lastName": "José",
      "exameId": "EXM-2026-003",
      "biNumber": "008345678LA047",
      "status": "REJECTED",
      "gradeDeclarationUrl": "https://example.com/documentos/resultado-003.pdf",
      "exameDate": "2026-01-16T09:00:00.000Z",
      "building": null,
      "room": null,
      "phoneNumber": "+244945678901",
      "attemptNumber": 2,
      "academicFalcultyId": "fac-003",
      "email": "carlos.jose@example.com",
      "paymentAmoute": 15000,
      "exameResults": 8.5,
      "passed": false,
      "fase": {
         "name": "2.ª Fase"
      },
      "ExamePayment": []
   }
]