import React from 'react'
import { TDepartemantProps } from '../../types'
import { ExpandebaleCard } from '../cards/department';

const Departments = ({ data }: TDepartemantProps) => {

   return (
      <section className='py-25'>
         <div className="container">
            <p className="text-xs tracking-[0.2em] opacity-60 mb-4 uppercase">Departamentos/Cursos</p>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-medium mb-12">
               Os nossos deptamentos
            </h2>
         </div>
         <div className="grid grid-cols-12 gap-6">
            {data && data.map((dep, i) => (
               <div className="col-span-6" key={dep.id}>
                  <ExpandebaleCard />
               </div>
            ))}
         </div>
      </section>
   )
}

export default Departments;
