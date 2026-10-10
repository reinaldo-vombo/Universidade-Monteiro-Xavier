import React from 'react'
import { Link, navigate } from 'gatsby';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../lib/services/api';
import { SEO } from '../../../components/seo';
import {
   ArrowLeft,
   CheckCircle2,
   Clock3,
   Download,
   FileText,
   MapPin,
   XCircle,
} from "lucide-react";
import { formatCurrency, formatDate } from '../../../lib/helpers/date';
import SingleExameSkeketon from '../../../components/skeleton/single-exame';
import { Perforation, TicketBarcode, Card, PaymentRow, Field, StubField, PaymentStatus } from '../../../components/cards/exame-card-tems';
import { revalidateTime } from '../../../config/query';

const STATUS_CONFIG = {
   CONFIRMED: { label: "Confirmado", fg: "#1F6F5C", bg: "#E3EEE9", icon: CheckCircle2 },
   WAITING_LIST: { label: "Pendente", fg: "#9C6B14", bg: "#F4EAD6", icon: Clock3 },
   CANCELLED: { label: "Cancelado", fg: "#A3402F", bg: "#F3E1DC", icon: XCircle },
};
const ATTEMPT_LABEL = { 1: "1ª inscrição", 2: "2ª inscrição", 3: "3ª inscrição" };
const ink = "#16233F";
const paper = "#F3F4EF";


export default function SigleRegisters(params: any) {
   const exameId = params.id

   const { data: candidate, isLoading } = useQuery({
      queryKey: ['candidate', exameId],
      queryFn: () => api.exames.byExameId(exameId),
      staleTime: revalidateTime.tenMinutes, // 2 min — estado de pagamento muda mais
   })

   if (isLoading) {
      return <SingleExameSkeketon />
   }

   if (!candidate) {
      return navigate('/exames-de-acesso/nao-encontrado')
   }

   const statusCfg = STATUS_CONFIG[candidate.status] ?? STATUS_CONFIG.WAITING_LIST;
   const StatusIcon = statusCfg.icon;
   const pagamentos = candidate.ExamePayment ?? [];
   const totalPago = pagamentos
      .filter((p) => p.status === "PAID")
      .reduce((s, p) => s + p.totalAmount, 0);
   const currency = pagamentos[0]?.currency ?? "AOA";
   const local =
      candidate.building && candidate.room
         ? `${candidate.building} · ${candidate.room}`
         : "A definir";

   return (
      <>

         <div
            style={{
               background: paper,
               minHeight: "100vh",
               fontFamily: "'IBM Plex Sans', sans-serif",
            }}
         >
            <style>{`
              @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
              @keyframes ticketIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
              .ticket-in { animation: ticketIn 0.5s ease-out both; }
              .ticket-in-2 { animation: ticketIn 0.5s ease-out 0.08s both; }
              .ticket-in-3 { animation: ticketIn 0.5s ease-out 0.16s both; }
              @media (prefers-reduced-motion: reduce) {
                .ticket-in, .ticket-in-2, .ticket-in-3 { animation: none; }
              }
              a:focus-visible, button:focus-visible {
                outline: 2px solid ${ink};
                outline-offset: 2px;
              }
            `}</style>

            <div className="max-w-3xl mx-auto px-4 md:px-0 py-8 md:py-20">
               <Link
                  to="/exames-de-acesso/listas"
                  className="inline-flex items-center gap-2 mb-6 md:mb-8 hover:opacity-70 transition-opacity"
                  style={{ fontSize: 12.5, letterSpacing: "0.06em", color: `${ink}80` }}
               >
                  <ArrowLeft size={14} />
                  TODOS OS CANDIDATOS
               </Link>

               {/* ── Admission ticket ───────────────────────────────── */}
               <div
                  className="ticket-in rounded-3xl overflow-hidden"
                  style={{ boxShadow: "0 1px 3px rgba(22,35,63,0.08), 0 12px 32px rgba(22,35,63,0.10)" }}
               >
                  <div style={{ background: ink }} className="px-6 md:px-10 pt-8 pb-2">
                     <div className="flex items-start justify-between gap-4">
                        <div>
                           <p
                              className="uppercase mb-3"
                              style={{
                                 fontFamily: "'IBM Plex Mono', monospace",
                                 fontSize: 11,
                                 letterSpacing: "0.2em",
                                 color: `${paper}60`,
                              }}
                           >
                              Cartão de admissão ao exame
                           </p>
                           <h1
                              style={{
                                 fontFamily: "'Fraunces', serif",
                                 fontWeight: 500,
                                 fontSize: "clamp(28px, 5vw, 42px)",
                                 color: paper,
                                 lineHeight: 1.05,
                              }}
                           >
                              {candidate.firstName} {candidate.middleName} {candidate.lastName}
                           </h1>
                           <p style={{ fontSize: 13.5, color: `${paper}70`, marginTop: 8 }}>
                              {candidate.email}
                           </p>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                           <span
                              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
                              style={{ background: statusCfg.bg, color: statusCfg.fg }}
                           >
                              <StatusIcon size={13} />
                              {statusCfg.label}
                           </span>
                           <span style={{ fontSize: 11.5, color: `${paper}55` }}>
                              {`${candidate.attemptNumber}ª inscrição`}
                           </span>
                        </div>
                     </div>

                     <div className="flex items-end justify-between mt-6 pb-2">
                        <p
                           style={{
                              fontFamily: "'IBM Plex Mono', monospace",
                              fontSize: 13,
                              letterSpacing: "0.08em",
                              color: `${paper}80`,
                           }}
                        >
                           {candidate.exameId}
                        </p>
                        <TicketBarcode value={candidate.exameId} />
                     </div>
                  </div>

                  <div style={{ background: ink }}>
                     <Perforation />
                  </div>

                  <div
                     style={{ background: ink }}
                     className="grid grid-cols-2 md:grid-cols-4 gap-x-6 px-6 md:px-10 pb-8 -mt-1 divide-y md:divide-y-0"
                  >
                     <div style={{ borderRight: `1px dashed ${paper}25` }}>
                        <StubField label="Fase" value={candidate.fase?.name ?? "—"} />
                     </div>
                     <div className="md:pl-2" style={{ borderRight: `1px dashed ${paper}25` }}>
                        <StubField label="Data" value={formatDate(new Date(candidate.exameDate))} />
                     </div>
                     <div className="md:pl-2" style={{ borderRight: `1px dashed ${paper}25` }}>
                        <StubField label="Local" value={local} />
                     </div>
                     <div className="md:pl-2">
                        <StubField label="Hora" value="11:00 – 12:00" />
                     </div>
                  </div>
               </div>

               {/* ── Body ────────────────────────────────────────────── */}
               <div className="mt-8 space-y-5">
                  <Card title="Dados pessoais" className="ticket-in-2">
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        <Field label="Nº de documento" value={candidate.biNumber} mono />
                        <Field label="Telefone" value={candidate.phoneNumber} />
                        <Field label="Email" value={candidate.email} />
                     </div>
                  </Card>

                  {candidate.exameResults != null ? (
                     <Card title="Resultado" className="ticket-in-2">
                        <div className="flex items-center gap-10">
                           <div>
                              <p style={{ fontSize: 11, letterSpacing: "0.08em", color: '#16233F50' }} className="uppercase mb-1">
                                 Nota
                              </p>
                              <p style={{ fontFamily: "'Fraunces', serif", fontSize: 38, fontWeight: 500, color: '#16233F50' }}>
                                 {candidate.exameResults}
                                 <span style={{ fontSize: 18, color: '#16233F50', marginLeft: 4 }}>/ 20</span>
                              </p>
                           </div>
                           <span
                              className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full"
                              style={{
                                 background: candidate.passed ? "#E3EEE9" : "#F3E1DC",
                                 color: candidate.passed ? "#1F6F5C" : "#A3402F",
                              }}
                           >
                              {candidate.passed ? "Aprovado" : "Reprovado"}
                           </span>
                        </div>
                     </Card>
                  ) : (
                     <Card title="Resultado" className="ticket-in-2">
                        <div className="flex items-center gap-3 py-1">
                           <Clock3 size={18} color={'#16233F50'} />
                           <p style={{ fontSize: 14, color: '#16233F70' }}>
                              A nota ainda não foi publicada. Volte a esta página depois da data do exame.
                           </p>
                        </div>
                     </Card>
                  )}

                  <Card title="Pagamentos" className="ticket-in-3">
                     {pagamentos.length === 0 ? (
                        <p style={{ fontSize: 14, color: '#16233F50' }}>Sem registos de pagamento.</p>
                     ) : (
                        <div className="space-y-3">
                           {pagamentos.map((p) => (
                              <>
                                 {p.status === 'PAID'
                                    ? <PaymentRow key={p.id} pagamento={p} exameId={candidate.exameId} />
                                    : <PaymentStatus exameId={candidate.exameId} pagamento={p} key={p.id} />}
                              </>
                           ))}
                           <div
                              className="flex justify-between items-center pt-4 mt-1"
                              style={{ borderTop: '1px solid #E4E3DA' }}
                           >
                              <p style={{ fontSize: 13.5, color: '#16233F5060' }}>Total pago</p>
                              <p style={{ fontSize: 17, fontWeight: 600, color: '#16233F' }}>
                                 {formatCurrency(totalPago, currency)}
                              </p>
                           </div>
                        </div>
                     )}
                  </Card>

                  {candidate.gradeDeclarationUrl && (
                     <a
                        href={candidate.gradeDeclarationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-4 rounded-2xl p-6 md:p-7 ticket-in-3 hover:opacity-90 transition-opacity"
                        style={{ background: "#FFFFFF", border: `1px solid #E4E3DA` }}
                     >
                        <div className="flex items-center gap-3">
                           <span
                              className="inline-flex items-center justify-center rounded-full"
                              style={{ width: 38, height: 38, background: "#F4EAD6", color: "#9C6B14" }}
                           >
                              <FileText size={17} />
                           </span>
                           <div>
                              <p style={{ fontSize: 14.5, fontWeight: 500, color: '#16233F' }}>
                                 Declaração de nota
                              </p>
                              <p style={{ fontSize: 12, color: '#16233F55', marginTop: 2 }}>
                                 Documento em PDF
                              </p>
                           </div>
                        </div>
                        <Download size={17} color={'#16233F70'} />
                     </a>
                  )}
               </div>

               <p
                  className="flex items-center gap-2 mt-8"
                  style={{ fontSize: 11.5, color: '#16233F45' }}
               >
                  <MapPin size={13} />
                  Apresente este cartão, impresso ou no telemóvel, no dia do exame.
               </p>
            </div>
         </div>

         <SEO title={`${candidate.firstName} ${candidate.lastName}`} />
      </>
   )
}
