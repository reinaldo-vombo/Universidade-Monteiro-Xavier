import React from 'react'
import { StaticImage } from 'gatsby-plugin-image'
import { Link } from 'gatsby'

const DescobreMore = () => {
   return (
      <section className='flex flex-col justify-center items-center relative overflow-hidden'>
         <Link to='/sobre/vida-no-campus' className='block p-4 bg-[#F2B632] hover:bg-amber-600 transition-colors z-10 rounded-full absolute m-auto uppercase '>Descubra a vida no campus</Link>
         <div className='flex'>
            <StaticImage src='../../images/capus-14.png' width={500} height={500} alt='life in campus' />
            <StaticImage src='../../images/capus-9.jpg' width={500} height={500} alt='life in campus' />
            <StaticImage src='../../images/capus-13.png' width={500} height={500} alt='life in campus' />
            <StaticImage src='../../images/capus-15.png' width={500} height={500} alt='life in campus' />
            <StaticImage src='../../images/capus-11.jpg' width={500} height={500} alt='life in campus' />

         </div>
      </section>
   )
}

export default DescobreMore
