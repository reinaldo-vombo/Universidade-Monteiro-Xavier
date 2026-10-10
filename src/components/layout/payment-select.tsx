import React, { useState } from 'react'
import { TBankAccounte } from '../../types'
import Accounts from '../cards/accounts';
import { PaymentCard } from '../cards/payment-card';
import { FileText, Hash, QrCode } from 'lucide-react';
type TProps = {
   accounts: TBankAccounte[] | undefined;
   exameId: string | undefined
   amount: number
   candidateId: string
   paymentId: string
}

const PAYMENT_TYPE_CONFIG = {
   INVOICE: { label: 'Fatura', icon: FileText, comingSoon: false },
   REFERENCE: { label: 'Referência', icon: Hash, comingSoon: true },
   QR: { label: 'QR Code', icon: QrCode, comingSoon: true },
} as const

type TPaymentType = keyof typeof PAYMENT_TYPE_CONFIG

function Step({ number, label, done }: { number: number; label: string; done?: boolean }) {
   return (
      <div className="flex items-center gap-2 mb-3">
         <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium shrink-0 ${done ? 'bg-[#1F6F5C] text-white' : 'bg-[#16233F]/8 text-[#16233F]/50'
               }`}
         >
            {done ? '✓' : number}
         </span>
         <p className="text-sm font-medium text-[#16233F]">{label}</p>
      </div>
   )
}

const PaymentSelect = ({ accounts, exameId, amount, candidateId, paymentId }: TProps) => {
   const [selectedAccount, setSelectedAccount] = useState<TBankAccounte | null>(null)

   return (
      <div className="space-y-8">
         <div>
            <Step number={1} label="Conta de destino" done={!!selectedAccount} />
            <Accounts
               accounts={accounts}
               selectedAccount={selectedAccount}
               onChange={setSelectedAccount}
            />
         </div>

         <div>
            <Step number={2} label="Método de pagamento" />
            {!selectedAccount && (
               <p className="text-xs text-[#16233F]/45 mb-3">
                  Selecione uma conta acima para continuar
               </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
               {(Object.keys(PAYMENT_TYPE_CONFIG) as TPaymentType[]).map((type) => {
                  const cfg = PAYMENT_TYPE_CONFIG[type]
                  const isDisabled = !exameId || !selectedAccount || cfg.comingSoon

                  return (
                     <PaymentCard
                        key={type}
                        selectedAccount={selectedAccount}
                        amount={amount}
                        candidateId={candidateId}
                        paymentId={paymentId}
                        type={type}
                        label={cfg.label}
                        icon={cfg.icon}
                        comingSoon={cfg.comingSoon}
                        disabled={isDisabled}
                     />
                  )
               })}
            </div>
         </div>
      </div>
   )
}
export default PaymentSelect
