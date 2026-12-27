import { Link } from 'gatsby'
import React from 'react'
import { ChevronsRight, Play } from 'lucide-react'
import {
   Breadcrumb,
   BreadcrumbItem,
   BreadcrumbLink,
   BreadcrumbList,
   BreadcrumbPage,
   BreadcrumbSeparator,
} from '../ui/breadcrumb'
import { images } from '@/images'
import MorphModal from '../shared/modal'
import CampusVideo from '../shared/video'
import { Location, useLocation } from '@reach/router'

type TProps = {
   links?: {
      lable: string
      url: string
   }[]
   title: string
   description?: string
   subTitle?: string
   thumbnail?: string
   videoUrl?: string
   videoPoster?: string
}

const PageHeader = ({ links, title, description, videoPoster, videoUrl, thumbnail = images.campus, subTitle }: TProps) => {
   const location = useLocation()
   const segments = location.pathname
      .split("/")
      .filter(Boolean)

   const breadcrumbs = segments.map((segment, index) => ({
      label: segment
         .replace(/-/g, " ")
         .replace(/\b\w/g, (letter) => letter.toUpperCase()),
      url: `/${segments.slice(0, index + 1).join("/")}/`,
   }))

   return (
      <header
         className="relative isolate bg-[#0D0D0D] bg-cover bg-center px-4 pb-16 pt-28 text-white md:px-20 md:pt-44"
         style={thumbnail ? { backgroundImage: `url(${thumbnail})` } : undefined}
      >
         {/* Véu escuro para manter o texto legível sobre a imagem */}
         {thumbnail ? <div className="absolute inset-0 -z-10 bg-black/60" /> : null}

         <Breadcrumb>
            <BreadcrumbList className="gap-2 text-base text-white sm:gap-3">
               {breadcrumbs.slice(0, -1).map((item) => (
                  <React.Fragment key={item.url}>
                     <BreadcrumbItem>
                        <BreadcrumbLink
                           asChild
                           className="text-white transition-colors hover:text-white/70"
                        >
                           <Link to={item.url}>{item.label}</Link>
                        </BreadcrumbLink>
                     </BreadcrumbItem>

                     <BreadcrumbSeparator className="text-white [&>svg]:size-4">
                        <ChevronsRight />
                     </BreadcrumbSeparator>
                  </React.Fragment>
               ))}

               <BreadcrumbItem>
                  <BreadcrumbPage className="text-white">
                     {title || breadcrumbs.at(-1)?.label}
                  </BreadcrumbPage>
               </BreadcrumbItem>
            </BreadcrumbList>
         </Breadcrumb>

         {subTitle ? <p className="mt-8 text-base text-white/60">{subTitle}</p> : null}

         <h1 className={`${subTitle ? 'mt-2' : 'mt-8'} font-serif text-4xl leading-tight md:text-6xl`}>
            {title}
         </h1>

         {/* Divisor: linha fina completa + trecho curto em destaque */}
         <div className="relative mt-6 h-px max-w-lg bg-white/20">
            <span className="absolute left-0 top-0 h-px w-36 bg-white" />
         </div>

         {description ? (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
               {description}
            </p>
         ) : null}
         {videoUrl ? (
            <MorphModal triggerStyle='absolute bg-transparent inset-0 text-white m-auto flex' trigger={<Play className='animate-pulse size-8 m-auto' />} title='Video Institucional'>
               <CampusVideo src={videoUrl} poster={videoPoster || ''} title='Video Institucional' />
            </MorphModal>
         ) : null}
      </header>
   )
}

export default PageHeader