import React from 'react'
import {
   Empty,
   EmptyContent,
   EmptyDescription,
   EmptyHeader,
   EmptyMedia,
   EmptyTitle,
} from "@/components/ui/empty"
import { List } from 'lucide-react'

type TProps = {
   title: string;
   description?: string
   className?: string
   iconStyle?: string
   children?: React.ReactNode
}

const EmptyState = ({ title, description, className, iconStyle, children }: TProps) => {
   return (
      <Empty>
         <EmptyHeader>
            <EmptyMedia variant="icon">
               <List className={iconStyle} />
            </EmptyMedia>
            <EmptyTitle className={className}>{title}</EmptyTitle>
            <EmptyDescription>{description}</EmptyDescription>
         </EmptyHeader>
         <EmptyContent>
            {children}
         </EmptyContent>
      </Empty>
   )
}

export default EmptyState
