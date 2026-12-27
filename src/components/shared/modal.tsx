
import React from "react"
import {
   MorphDialog,
   MorphDialogClose,
   MorphDialogContent,
   MorphDialogDescription,
   MorphDialogTitle,
   MorphDialogTrigger,
} from "@/components/ui/morphing-dialog"
import { cn } from "@/lib/utils"

type MorphDialogDemoProps = {
   children?: React.ReactNode
   className?: string
   trigger: React.ReactNode
   triggerStyle?: string
   title: string
   description?: string
}

export default function MorphModal({ children, title, trigger, className, triggerStyle, description }: MorphDialogDemoProps) {

   return (
      <MorphDialog>
         <MorphDialogTrigger className={cn("w-72 p-3", triggerStyle)}>
            {trigger}
         </MorphDialogTrigger>
         <MorphDialogContent className={className}>
            <MorphDialogTitle>{title}</MorphDialogTitle>
            <MorphDialogDescription>
               {description}
            </MorphDialogDescription>
            {children}
         </MorphDialogContent>
      </MorphDialog>
   )
}