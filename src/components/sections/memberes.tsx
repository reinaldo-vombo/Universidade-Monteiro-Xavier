import React from 'react'

const Memberes = () => {
   return (
      <div>
         <div className="flex flex-col gap-6 max-w-2xl py-12">
            <span className="w-fit px-3 py-1 text-sm font-normal text-muted-foreground bg-teal-400/10 rounded-full">Trusted by 20,000+ Happy Learners</span>
            <div className="flex flex-col gap-4">
               <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-foreground tracking-tight">Rise to the Top 1% with Elite MasterclassNamees</h1>
               <p className="text-base font-normal text-muted-foreground max-w-md">Learn from experts in product, growth, tech, data, expertly become top 1% fast, career-focused, and effectively.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
               <button type="button" data-slot="button" className="group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding whitespace-nowrap outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([className*='size-'])]:size-4 bg-primary text-primary-foreground hover:bg-primary/80 gap-1.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 relative text-sm font-medium rounded-full h-12 p-1 ps-5 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-5 w-fit overflow-hidden cursor-pointer">
                  <span className="relative z-9 transition-all duration-500">View Courses</span>
                  <div className="absolute right-1 w-10 h-10 bg-background text-foreground rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-up-right" aria-hidden="true">
                        <path d="M7 7h10v10">
                        </path><path d="M7 17 17 7"></path></svg></div></button><button type="button" tabIndex={0} data-slot="button" className="group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([className*='size-'])]:size-4 border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 gap-1.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-12 px-6 rounded-full text-foreground cursor-pointer">
                  Schedule a call
               </button>
            </div>
         </div>
         <div>

         </div>
      </div>
   )
}

export default Memberes;
