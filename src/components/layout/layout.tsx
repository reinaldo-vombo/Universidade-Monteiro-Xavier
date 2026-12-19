import React, { ReactNode } from 'react'
import Navbar from '../navigation/nav-bar'
import Footer from '../sections/footer'
import ToolbarDynamic from '../mobile/tab/tab-nav'
import { PageTransition } from '../ui/page-transition'
type TProps = {
   children: ReactNode
}
//bg-[#F7F5F0]'
export default function RootLayout({ children }: TProps) {
   return (
      <>
         <Navbar />
         <PageTransition id={''} transition="slide" className="bg-background">
            <main className='bg-[#141F33] text-white relative'>
               {children}
            </main>
         </PageTransition>
         <ToolbarDynamic />
         <Footer />
      </>
   )
}
