import React from 'react'

import { Check, Download, Loader, X } from "lucide-react";
import { Separator } from "../ui/separator";
import { formatCurrency, formatDate } from "../../lib/helpers/date";
import { TExamePayment } from '../../types';
import { TStatus } from '../../types/enum';

type TProps = {
   payment: TExamePayment;
};

const statusConfig: Record<TStatus, { label: string; className: string; icon: React.ReactNode }> = {
   APROVE: {
      label: 'Aprovado',
      className: 'bg-green-500/10 text-green-500 border border-green-500/20',
      icon: <Check className="size-3.5" />,
   },
   PENDING: {
      label: 'Pendente',
      className: 'bg-orange-500/10 text-orange-500 border border-orange-500/20',
      icon: <Loader className="size-3.5 animate-spin" />,
   },
   DENIDE: {
      label: 'Recusado',
      className: 'bg-red-500/10 text-red-500 border border-red-500/20',
      icon: <X className="size-3.5" />,
   },
};

const InvoiceDetails = ({ payment }: TProps) => {

   const uniAccount = payment.universityBankAccount;
   const status = statusConfig[payment.status];

   const subtotal = payment.paymentItems?.reduce((acc, item) => acc + item.amount, 0) || 0;
   const total = subtotal + (payment.extraAmount || 0);

   return (
      <div className="rounded-xl border overflow-hidden max-w-3xl mx-auto">

         {/* Cabeçalho */}
         <div className="flex items-start justify-between p-6 bg-neutral-900/50">
            <div>
               <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-2xl font-bold">Fatura</h2>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${status.className}`}>
                     {status.icon} {status.label}
                  </span>
               </div>
               <p className="text-neutral-500 text-sm">
                  Nº <span className="text-white font-medium">{payment.id}</span>
               </p>
               {payment.transactionRef && (
                  <p className="text-neutral-500 text-xs mt-0.5">
                     Ref. Transação: <span className="text-neutral-300">{payment.transactionRef}</span>
                  </p>
               )}
            </div>
            <div className="rounded-lg bg-white p-1.5 w-fit shrink-0">
               <img src="../../logo.svg" width={40} height={40} alt="App logo" />
            </div>
         </div>

         <Separator />

         {/* Pagador / Recebedor */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
            <div className="space-y-3">
               <p className="text-xs uppercase tracking-wide text-neutral-500 font-medium">Pago por</p>
               <div className="space-y-1.5 text-sm">
                  <p className="font-semibold">{payment.payerName || '—'}</p>
                  <p className="text-neutral-400">{payment.payerBank || '—'}</p>
                  <p className="text-neutral-400">{payment.payerIban || '—'}</p>
                  <p className="text-neutral-400">{payment.method}</p>
               </div>
            </div>

            <div className="space-y-3 md:text-right">
               <p className="text-xs uppercase tracking-wide text-neutral-500 font-medium">Recebido por</p>
               <div className="space-y-1.5 text-sm">
                  {uniAccount ? (
                     <>
                        <p className="font-semibold">{uniAccount.accountName}</p>
                        <p className="text-neutral-400">{uniAccount.bankName}</p>
                        <p className="text-neutral-400">{uniAccount.iban}</p>
                     </>
                  ) : (
                     <p className="text-neutral-500">Conta bancária não configurada</p>
                  )}
               </div>
            </div>
         </div>

         <Separator />

         {/* Datas */}
         <div className="grid grid-cols-2 gap-6 p-6">
            <div className="space-y-1.5">
               <p className="text-xs uppercase tracking-wide text-neutral-500 font-medium">Data de Emissão</p>
               <b className="text-sm">{formatDate(payment.createdAt)}</b>
            </div>
            <div className="space-y-1.5 text-right">
               <p className="text-xs uppercase tracking-wide text-neutral-500 font-medium">Data de Pagamento</p>
               <b className="text-sm">{payment.paidAt ? formatDate(payment.paidAt) : '—'}</b>
            </div>
         </div>

         <Separator />

         {/* Itens */}
         <div className="p-6 space-y-4">
            <table className="w-full text-sm">
               <thead>
                  <tr className="text-neutral-500 text-xs uppercase tracking-wide">
                     <th className="text-left font-medium pb-3">Descrição</th>
                     <th className="text-right font-medium pb-3 w-32">Valor</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-neutral-800">
                  {payment.paymentItems && payment.paymentItems.length > 0 ? (
                     payment.paymentItems.map((item) => (
                        <tr key={item.id}>
                           <td className="py-3">
                              <p className="font-medium">{item.description}</p>
                              <p className="text-xs text-neutral-500">{item.entityType}</p>
                           </td>
                           <td className="py-3 text-right font-medium">
                              {formatCurrency(item.amount)} {payment.currency}
                           </td>
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={2} className="py-6 text-center text-neutral-500">
                           Nenhum item registado
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>

            <Separator />

            {/* Totais */}
            <div className="flex justify-end">
               <div className="w-full sm:w-64 space-y-2">
                  <div className="flex justify-between items-center text-sm">
                     <span className="text-neutral-500">Subtotal</span>
                     <span>{formatCurrency(subtotal)} {payment.currency}</span>
                  </div>
                  {payment.extraAmount > 0 && (
                     <div className="flex justify-between items-center text-sm">
                        <span className="text-neutral-500">Crédito Extra</span>
                        <span>{formatCurrency(payment.extraAmount)} {payment.currency}</span>
                     </div>
                  )}
                  <Separator />
                  <div className="flex justify-between items-center pt-1">
                     <b>Total</b>
                     <b className="text-lg">{formatCurrency(payment.totalAmount || total)} {payment.currency}</b>
                  </div>
               </div>
            </div>
         </div>

         <Separator />

         {/* Rodapé */}
         <div className="flex items-center justify-between p-4">
            <p className="text-xs text-neutral-500">
               Este documento foi gerado automaticamente pelo sistema
            </p>
            {payment.ReceiptUrl && (

               <a href={payment.ReceiptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-medium text-blue-500 hover:text-blue-400"
               >
                  <Download className="size-3.5" />
                  Baixar Comprovativo
               </a>
            )}
         </div>
      </div>
   )
}