import React from 'react'

export const SingleExameSkeketon = () => {
   return (
      <section className='exame'>
         <div className="px-4 md:px-20 pt-8 md:pt-36 pb-16">
            <div className="bg-white border border-[#0D0D0D]/8 rounded-2xl p-6 animate-pulse" />
         </div>

         <div className="max-w-5xl mx-auto px-6 md:px-20 py-16 space-y-8">
            <div className="flex items-center justify-around">
               <div className='bg-white border border-[#0D0D0D]/8 rounded-2xl p-7 flex items-center justify-between'>
                  {['', '', ''].map((_, i) => (
                     <div className="flex-1 space-y-2">
                        <div className="h-4 bg-[#0D0D0D]/6 rounded w-3/4 animate-pulse" />
                        <div className="h-3 bg-[#0D0D0D]/4 rounded w-1/2 animate-pulse" />
                     </div>
                  ))}
               </div>

            </div>
         </div>

      </section>
   )
}


