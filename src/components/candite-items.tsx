import React from 'react'


export function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
   return (
      <div className="bg-white border border-[#0D0D0D]/8 rounded-2xl p-7">
         <p className="text-xs tracking-[0.2em] text-[#0D0D0D]/35 uppercase mb-6">{title}</p>
         {children}
      </div>
   )
}

export function Field({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
   return (
      <div>
         <p className="text-xs tracking-wide text-[#0D0D0D]/35 uppercase mb-1">{label}</p>
         <p className={`text-sm text-[#0D0D0D] font-medium break-all
                     ${mono ? 'font-mono text-xs text-[#0D0D0D]/60' : ''}`}>
            {value}
         </p>
      </div>
   )
}

