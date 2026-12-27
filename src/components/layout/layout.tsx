import React, { ReactNode } from 'react'
import Navbar from '../navigation/nav-bar'
import Footer from './footer'
import ToolbarDynamic from '../mobile/tab/tab-nav'
import { PageTransition } from '../ui/page-transition'
import ProximitySidebar from '../navigation/side-bar-nav'

type TProps = {
   children: ReactNode
   location?: string
}
//bg-[#F7F5F0]'
export default function RootLayout({ children, location }: TProps) {
   return (
      <>
         <Navbar location={location} />
         <PageTransition id={'1'} transition="slide" className="bg-background">
            <main className='bg-[#141F33] text-white relative'>
               <ProximitySidebar currentPath={location || ''} />
               {children}
            </main>
         </PageTransition>
         <ToolbarDynamic />
         <Footer />
      </>
   )
}
