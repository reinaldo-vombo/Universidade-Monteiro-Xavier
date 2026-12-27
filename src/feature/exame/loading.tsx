import React from 'react'

import { Button } from '@/components/ui/button'
import { RotateCw, SearchX, WifiOff } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton';

// Base comum: canhoto + picotado + conteúdo
function ResultSlip({ stub, children }: { stub: React.ReactNode; children: React.ReactNode }) {
   return (
      <div className="grid overflow-hidden rounded-xl bg-white shadow-lg shadow-[#071A3D]/5 md:grid-cols-[13rem_1fr]">
         <div className="flex items-center justify-center border-b-2 border-dashed border-[#EEF2F8] bg-[#071A3D] p-8 md:border-b-0 md:border-r-2">
            {stub}
         </div>
         <div className="p-6 md:p-10">{children}</div>
      </div>
   )
}

export function ResultNotFound({ code }: { code: string }) {
   return (
      <ResultSlip stub={<SearchX aria-hidden className="size-14 text-[#F2B21B]" strokeWidth={1.25} />}>
         <p className="break-all font-mono text-sm text-slate-500 line-through decoration-[#F2B21B] decoration-2">
            {code}
         </p>
         <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#071A3D] md:text-3xl">
            Não encontrámos este código
         </h2>
         <p className="mt-3 max-w-md text-slate-600">
            Confirme se escreveu o código tal como aparece no comprovativo. Se estiver correto,
            o resultado pode ainda não ter sido publicado.
         </p>
      </ResultSlip>
   )
}

export function ResultError({ onRetry, isRetrying }: { onRetry: () => void; isRetrying: boolean }) {
   return (
      <div role="alert">
         <ResultSlip stub={<WifiOff aria-hidden className="size-14 text-red-300" strokeWidth={1.25} />}>
            <h2 className="text-2xl font-bold tracking-tight text-[#071A3D] md:text-3xl">
               A consulta não foi concluída
            </h2>
            <p className="mt-3 max-w-md text-slate-600">
               Houve uma falha na ligação ou no servidor. Isto não diz nada sobre o seu resultado.
            </p>
            <Button
               type="button"
               onClick={onRetry}
               disabled={isRetrying}
               className="mt-6 bg-[#071A3D] text-white hover:bg-[#12306A]"
            >
               <RotateCw aria-hidden className={isRetrying ? 'animate-spin motion-reduce:animate-none' : ''} />
               {isRetrying ? 'A tentar...' : 'Tentar novamente'}
            </Button>
         </ResultSlip>
      </div>
   )
}

export function ResultSkeleton() {
   const bar = 'bg-slate-200 motion-reduce:animate-none'

   return (
      <div role="status">
         <span className="sr-only">A pesquisar o resultado...</span>
         <ResultSlip stub={<Skeleton className="size-24 rounded-full bg-white/10 motion-reduce:animate-none" />}>
            <Skeleton className={`h-4 w-32 ${bar}`} />
            <Skeleton className={`mt-3 h-8 w-3/4 ${bar}`} />
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
               {[0, 1, 2].map((item) => (
                  <div key={item} className="space-y-2 border-t border-slate-100 pt-4">
                     <Skeleton className={`h-3 w-16 ${bar}`} />
                     <Skeleton className={`h-5 w-full ${bar}`} />
                  </div>
               ))}
            </div>
         </ResultSlip>
      </div>
   )
}