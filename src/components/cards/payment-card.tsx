import React, { useState } from 'react'
   ;
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { TBankAccounte } from '../../types';
import AdmitionExamePaymentForm from '../../forms/adimition-payment';
import { LucideIcon } from 'lucide-react';
import { toast } from 'sonner';

type TPaymentType = "INVOICE" | "REFERENCE" | "QR";
type PaymentCardProps = {
   type: TPaymentType
   label: string
   icon: LucideIcon
   comingSoon: boolean
   disabled: boolean
   amount: number
   candidateId: string
   paymentId: string
   selectedAccount: TBankAccounte | null
}

const LOGO_MAP: Record<TPaymentType, string> = {
   INVOICE: '/recipt.png',
   REFERENCE: '/icons8-payment-48.png',
   QR: '/icons8-qrcode-24.png',
}

function CopyField({ label, value }: { label: string; value: string }) {
   const [copied, setCopied] = useState(false)

   const copy = async () => {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      toast.success('Texto copiado')
      setTimeout(() => setCopied(false), 1500)
   }

   return (
      <button
         type="button"
         onClick={copy}
         className="flex items-center justify-between w-full py-2 group text-left"
      >
         <div>
            <p className="text-[11px] uppercase tracking-wide text-[#16233F]/45">{label}</p>
            <p className="text-sm font-mono text-[#16233F]">{value}</p>
         </div>
         <span className="text-xs text-[#16233F]/40 group-hover:text-[#16233F]/70">
            {copied ? 'Copiado ✓' : 'Copiar'}
         </span>
      </button>
   )
}

export function PaymentCard({
   type,
   label,
   icon: Icon,
   comingSoon,
   disabled,
   amount,
   candidateId,
   paymentId,
   selectedAccount,
}: PaymentCardProps) {
   const logo = LOGO_MAP[type]
   const year = new Date().getFullYear()

   return (
      <h1>hello</h1>
      // <MorphingDialog transition={{ type: 'spring', stiffness: 200, damping: 24 }}>
      //    <MorphingDialogTrigger
      //       disabled={disabled}
      //       style={{ borderRadius: '8px' }}
      //       className={`relative border w-full text-left transition-colors ${disabled
      //          ? 'border-[#16233F]/10 bg-[#16233F]/2 cursor-not-allowed'
      //          : 'border-[#16233F]/15 bg-white hover:border-[#16233F]/30'
      //          }`}
      //    >
      //       {comingSoon && (
      //          <span className="absolute top-2 right-2 text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F4EAD6] text-[#9C6B14]">
      //             Brevemente
      //          </span>
      //       )}
      //       <div className="flex items-center space-x-3 p-3">
      //          <div
      //             className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 overflow-hidden ${disabled ? 'bg-[#16233F]/5' : 'bg-[#16233F]/4'
      //                }`}
      //          >
      //             {/* <img
      //                src={logo}
      //                alt={label}
      //                className={`h-8 w-8 object-cover object-top ${disabled ? 'grayscale' : ''}`}
      //             /> */}
      //             <Icon />
      //          </div>
      //          <div className="flex flex-col items-start justify-center min-w-0">
      //             <p className="text-xs font-medium text-[#16233F] truncate">{label}</p>
      //             <p className={`text-[11px] ${disabled ? 'text-[#16233F]/40' : 'text-[#1F6F5C]'}`}>
      //                {comingSoon ? 'Em breve' : disabled ? 'Selecione uma conta' : 'Disponível'}
      //             </p>
      //          </div>
      //       </div>
      //    </MorphingDialogTrigger>

      //    <MorphingDialogContainer>
      //       <MorphingDialogContent
      //          style={{ borderRadius: '12px' }}
      //          className="relative h-auto w-125 border border-[#16233F]/10 bg-white"
      //       >
      //          <ScrollArea className="h-175" type="scroll">
      //             <div className="relative p-6">
      //                <div className="flex justify-center py-8">
      //                   <MorphingDialogImage src={logo} alt={label} className="h-auto w-full rounded-lg" />
      //                </div>

      //                <MorphingDialogTitle className="text-[#16233F]">{label}</MorphingDialogTitle>
      //                <MorphingDialogSubtitle className="font-light text-[#16233F]/45">
      //                   Carregue o respetivo comprovativo em formato PDF.
      //                </MorphingDialogSubtitle>

      //                <div className="mt-5 space-y-5 text-sm text-[#16233F]/80">
      //                   <p>
      //                      Certifique-se de que o comprovativo está legível e corresponde ao pagamento efetuado.
      //                   </p>
      //                   <Separator />

      //                   <div>
      //                      <p className="text-[11px] uppercase tracking-wide text-[#16233F]/45 mb-1">
      //                         Exame
      //                      </p>
      //                      <p className="font-medium text-[#16233F]">Exame de Acesso {year}</p>
      //                   </div>

      //                   <div>
      //                      <p className="text-[11px] uppercase tracking-wide text-[#16233F]/45 mb-1">
      //                         Valor a pagar
      //                      </p>
      //                      <p className="text-2xl font-medium text-[#16233F]">
      //                         {amount.toLocaleString('pt-PT')} AOA
      //                      </p>
      //                   </div>

      //                   <Separator />

      //                   <div>
      //                      <h3 className="text-sm font-medium text-[#16233F] mb-2">
      //                         Coordenadas bancárias da universidade
      //                      </h3>
      //                      {selectedAccount ? (
      //                         <div className="divide-y divide-[#16233F]/8">
      //                            <CopyField label="Banco" value={selectedAccount.bankName} />
      //                            <CopyField label="Titular" value={selectedAccount.accountName} />
      //                            <CopyField label="Nº Conta" value={selectedAccount.accountNumber} />
      //                            <CopyField label="IBAN" value={selectedAccount.iban} />
      //                         </div>
      //                      ) : (
      //                         <p className="text-[#16233F]/45 border border-dashed border-[#16233F]/15 rounded-lg py-4 text-center text-xs">
      //                            Nenhuma conta bancária selecionada
      //                         </p>
      //                      )}
      //                   </div>

      //                   <AdmitionExamePaymentForm candidateId={candidateId} paymentId={paymentId} />
      //                </div>
      //             </div>
      //          </ScrollArea>
      //          <MorphingDialogClose className="text-[#16233F]/50" />
      //       </MorphingDialogContent>
      //    </MorphingDialogContainer>
      // </MorphingDialog>
   )
}