import React from 'react'
import { TBankAccounte } from '../../types'
const BANK_LOGO: Record<string, string> = {
   BAI: '/bai-d.png',
   BFA: '/bfa.png',
}

type TAccountsProps = {
   accounts: TBankAccounte[] | undefined
   selectedAccount: TBankAccounte | null
   onChange: (account: TBankAccounte) => void
}

const Accounts = ({ accounts, selectedAccount, onChange }: TAccountsProps) => {
   if (!accounts || accounts.length === 0) {
      return (
         <p className="text-sm text-[#16233F]/40 border border-dashed border-[#16233F]/15 rounded-xl py-6 text-center">
            Nenhuma conta bancária encontrada
         </p>
      )
   }

   return (
      <div role="radiogroup" aria-label="Conta bancária" className="grid sm:grid-cols-2 gap-3">
         {accounts.map((account) => {
            const isSelected = selectedAccount?.id === account.id
            const logo = BANK_LOGO[account.bankName]

            return (
               <button
                  key={account.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onChange(account)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors ${isSelected
                        ? 'border-[#16233F] bg-white shadow-sm'
                        : 'border-[#16233F]/10 bg-[#16233F]/2 hover:border-[#16233F]/25'
                     }`}
               >
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#16233F]/10 flex items-center justify-center shrink-0 overflow-hidden">
                     {logo ? (
                        <img src={logo} alt={account.bankName} className="w-7 h-7 object-contain" />
                     ) : (
                        <span className="text-[10px] font-semibold text-[#16233F]/50">
                           {account.bankName}
                        </span>
                     )}
                  </div>

                  <div className="min-w-0">
                     <p className="text-sm font-medium text-[#16233F] truncate">
                        {account.accountName}
                     </p>
                     <p className="text-xs font-mono text-[#16233F]/50">
                        {account.accountNumber}
                     </p>
                  </div>

                  <span
                     className={`ml-auto w-4 h-4 rounded-full border-2 shrink-0 ${isSelected ? 'border-[#16233F] bg-[#16233F]' : 'border-[#16233F]/25'
                        }`}
                  />
               </button>
            )
         })}
      </div>
   )
}

export default Accounts;
