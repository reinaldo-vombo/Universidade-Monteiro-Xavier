import React from 'react'
import { Receipt } from "lucide-react";
import { formatCurrency } from '../../lib/helpers/date';
import { Link } from 'gatsby';
import { TExamePayment } from '../../types';

const ink = "#16233F";
const paper = "#F3F4EF";
const paperLine = "#E4E3DA";

const PAYMENT_STATUS_CONFIG: any = {
   PAID: { label: "Pago", fg: "#1F6F5C", bg: "#E3EEE9" },
   PENDING: { label: "Pendente", fg: "#9C6B14", bg: "#F4EAD6" },
   OVERDUE: { label: "Falhou", fg: "#A3402F", bg: "#F3E1DC" },
};
const PAYMENT_METHOD_LABEL: Record<string, string> = {
   BANK_TRANSFER: 'Transferência Bancária',
   CASH: 'Numerário',
   CARD: 'Cartão',
   MULTICAIXA: 'Multicaixa',
}
const PAYMENT_STATUS_LABEL: Record<string, string> = {
   PAID: 'Pago',
   PENDING: 'Pendente',
   FAILED: 'Falhado',
}

export function TicketBarcode({ value }: any) {
   const bars = Array.from(value).map((ch: any) => (ch.charCodeAt(0) % 4) + 1);
   let x = 0;
   const rects = bars.map((w, i) => {
      const rect = (
         <rect key={i} x={x} y={0} width={w} height={28} fill={paper} opacity={0.9} />
      );
      x += w + 2;
      return rect;
   });
   return (
      <svg width={x} height={28} viewBox={`0 0 ${x} 28`} aria-hidden="true">
         {rects}
      </svg>
   );
}

export function Perforation() {
   const holes = Array.from({ length: 22 });
   return (
      <div className="relative flex items-center px-4 md:px-10" style={{ height: 22 }}>
         <div
            className="absolute left-0 right-0"
            style={{ top: "50%", borderTop: `1.5px dashed ${ink}55` }}
         />
         <div className="relative w-full flex justify-between">
            {holes.map((_, i) => (
               <span
                  key={i}
                  style={{ width: 10, height: 10, borderRadius: 9999, background: paper }}
               />
            ))}
         </div>
      </div>
   );
}

export function Eyebrow({ children }: any) {
   return (
      <p
         className="uppercase mb-5"
         style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11,
            letterSpacing: "0.18em",
            color: `${ink}80`,
         }}
      >
         {children}
      </p>
   );
}

export function Card({ title, children, className = "" }: any) {
   return (
      <section
         className={`rounded-2xl p-6 md:p-8 ${className}`}
         style={{ background: "#FFFFFF", border: `1px solid ${paperLine}` }}
      >
         <Eyebrow>{title}</Eyebrow>
         {children}
      </section>
   );
}

export function Field({ label, value, mono = false }: any) {
   return (
      <div>
         <p
            className="uppercase mb-1"
            style={{ fontSize: 11, letterSpacing: "0.08em", color: `${ink}60` }}
         >
            {label}
         </p>
         <p
            style={{
               fontFamily: mono ? "'IBM Plex Mono', monospace" : "'IBM Plex Sans', sans-serif",
               fontSize: mono ? 13 : 14.5,
               color: mono ? `${ink}90` : ink,
               fontWeight: mono ? 400 : 500,
               wordBreak: "break-all",
            }}
         >
            {value}
         </p>
      </div>
   );
}

export function StubField({ label, value }: any) {
   return (
      <div className="py-5">
         <p
            className="uppercase mb-1.5"
            style={{
               fontFamily: "'IBM Plex Mono', monospace",
               fontSize: 10.5,
               letterSpacing: "0.16em",
               color: `${paper}70`,
            }}
         >
            {label}
         </p>
         <p
            style={{
               fontFamily: "'Fraunces', serif",
               fontSize: 20,
               fontWeight: 500,
               color: paper,
            }}
         >
            {value}
         </p>
      </div>
   );
}

export function PaymentRow({ pagamento }: any) {
   const cfg = PAYMENT_STATUS_CONFIG[pagamento.status] ?? PAYMENT_STATUS_CONFIG.PENDING;
   return (
      <a
         href={pagamento.ReceiptUrl}
         target="_blank"
         rel="noreferrer"
         className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl transition-colors"
         style={{ background: `${ink}05`, border: `1px solid ${paperLine}` }}
      >
         <div className="flex items-center gap-3">
            <span
               className="inline-flex items-center justify-center rounded-full shrink-0"
               style={{ width: 34, height: 34, background: cfg.bg, color: cfg.fg }}
            >
               <Receipt size={16} />
            </span>
            <div>
               <p style={{ fontSize: 14, fontWeight: 500, color: ink }}>
                  Ref. {pagamento.transactionRef}
               </p>
               <p
                  style={{
                     fontFamily: "'IBM Plex Mono', monospace",
                     fontSize: 11.5,
                     color: `${ink}55`,
                     marginTop: 2,
                  }}
               >
                  Ver comprovativo ↗
               </p>
            </div>
         </div>

         <div className="flex items-center gap-4">
            <p style={{ fontSize: 15, fontWeight: 600, color: ink }}>
               {formatCurrency(pagamento.totalAmount)}
            </p>
            <span
               className="text-xs font-medium px-2.5 py-1 rounded-full"
               style={{ background: cfg.bg, color: cfg.fg }}
            >
               {cfg.label}
            </span>
         </div>
      </a>
   );
}
export function PaymentStatus({ pagamento, exameId }: { pagamento: TExamePayment, exameId: string, }) {
   const isPaid = pagamento.status === 'PAID'
   const paymentUrl = `/exames-de-acesso/pagamento?exameId=${exameId}&candidateId=${pagamento.canditateId}&paymentId=${pagamento.id}&totalAmout=${pagamento.totalAmount}`

   return (
      <Link to={paymentUrl} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4
                    p-4 rounded-xl bg-[#0D0D0D]/3 border border-[#0D0D0D]/5">
         <div className="flex items-center gap-3">
            <span className={`w-2 h-2 rounded-full shrink-0
                          ${isPaid ? 'bg-emerald-500' : 'bg-amber-400'}`} />
            <div>
               <p className="text-sm font-medium text-[#0D0D0D]">
                  {PAYMENT_METHOD_LABEL[pagamento.method] ?? pagamento.method}
               </p>
               {pagamento.payerName && (
                  <p className="text-xs text-[#0D0D0D]/40 mt-0.5">{pagamento.payerName}</p>
               )}
            </div>
         </div>

         <div className="flex items-center gap-6 sm:gap-8">
            {/* Items do pagamento */}
            <div className="text-xs text-[#0D0D0D]/40 space-y-0.5">
               {pagamento.paymentItems?.map(item => (
                  <p key={item.id}>{item.description}</p>
               ))}
            </div>

            <div className="text-right">
               <p className="text-sm font-medium text-[#0D0D0D]">

                  {formatCurrency(pagamento.totalAmount)}
               </p>
               <span className={`text-xs font-medium
                            ${isPaid ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {PAYMENT_STATUS_LABEL[pagamento.status] ?? pagamento.status}
               </span>
            </div>
         </div>
      </Link>
   )
}