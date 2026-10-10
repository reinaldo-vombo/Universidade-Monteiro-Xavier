import React from 'react'

const Resources = () => {
   return (
      <section id="resources" className="py-10 md:py-20">
         <div className="max-w-7xl xl:px-16 lg:px-8 px-4 mx-auto">
            <div className="flex flex-col gap-16">
               <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="flex flex-col gap-4 justify-center items-start grow" style={{ opacity: 1, transform: "none" }}>
                     <span data-slot="badge" data-variant="default" className="group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden border-transparent whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&amp;&gt;svg]:pointer-events-none [&amp;&gt;svg]:size-3! [a]:hover:bg-primary/80 bg-teal-400/10 text-muted-foreground text-sm font-normal py-1 px-3 h-7 rounded-full border-0 hover:bg-teal-400/10">Resources</span>
                     <h2 className="text-foreground text-3xl sm:text-5xl font-semibold">Insights and expert advice.</h2>
                  </div>
                  <p className="text-base font-normal text-muted-foreground max-w-md" style={{ opacity: 1, transform: "none" }}>Stay informed with articles, career tips, industry insights, and learning strategies from experienced professionals.</p>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <a href="#" className="group flex flex-col gap-5" style={{ opacity: 1, transform: "none" }}>
                     <div data-slot="card" data-size="default" className="group/card flex flex-col gap-(--card-spacing) overflow-hidden bg-card py-(--card-spacing) text-sm text-card-foreground ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[&gt;img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl p-0 ring-0 border-0 rounded-none shadow-none">
                        <div data-slot="card-content" className="px-(--card-spacing) p-0 group flex flex-col gap-5">
                           <div className="w-full h-64 sm:h-80 lg:h-105 rounded-[20px] overflow-hidden group">
                              <img src="https://images.shadcnspace.com/assets/blog/landingpage-05-blog-img-1.webp" alt="5 skills every digital professional should learn in 2026" className="w-full h-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-110" />
                           </div>
                           <div className="flex flex-col gap-2">
                              <p className="text-base font-normal text-muted-foreground">February 22, 2026</p>
                              <p className="text-2xl font-semibold text-foreground">5 skills every digital professional should learn in 2026</p>
                           </div>
                        </div>
                     </div>
                  </a>
                  <a href="#" className="group flex flex-col gap-5" style={{ opacity: 1, transform: "none" }}><div data-slot="card" data-size="default" className="group/card flex flex-col gap-(--card-spacing) overflow-hidden bg-card py-(--card-spacing) text-sm text-card-foreground ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[&gt;img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl p-0 ring-0 border-0 rounded-none shadow-none">
                     <div data-slot="card-content" className="px-(--card-spacing) p-0 group flex flex-col gap-5"><div className="w-full h-64 sm:h-80 lg:h-105 rounded-[20px] overflow-hidden group">
                        <img src="https://images.shadcnspace.com/assets/blog/landingpage-05-blog-img-2.webp" alt="Building a strong portfolio that gets you hired" className="w-full h-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-110" />
                     </div>
                        <div className="flex flex-col gap-2">
                           <p className="text-base font-normal text-muted-foreground">February 22, 2026</p><p className="text-2xl font-semibold text-foreground">Building a strong portfolio that gets you hired</p></div>
                     </div>
                  </div>
                  </a>
                  <a href="#" className="group flex flex-col gap-5" style={{ opacity: 1, transform: "none" }}>
                     <div data-slot="card" data-size="default" className="group/card flex flex-col gap-(--card-spacing) overflow-hidden bg-card py-(--card-spacing) text-sm text-card-foreground ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[&gt;img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl p-0 ring-0 border-0 rounded-none shadow-none"><div data-slot="card-content" className="px-(--card-spacing) p-0 group flex flex-col gap-5">
                        <div className="w-full h-64 sm:h-80 lg:h-105 rounded-[20px] overflow-hidden group">
                           <img src="https://images.shadcnspace.com/assets/blog/blog-5-img-3.webp" alt="How AI is changing the future of online education" className="w-full h-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-110" />
                        </div>
                        <div className="flex flex-col gap-2">
                           <p className="text-base font-normal text-muted-foreground">February 22, 2026</p><p className="text-2xl font-semibold text-foreground">How AI is changing the future of online education</p>
                        </div>
                     </div>
                     </div>
                  </a>
               </div>
            </div>
         </div>
      </section>
   )
}

export default Resources
