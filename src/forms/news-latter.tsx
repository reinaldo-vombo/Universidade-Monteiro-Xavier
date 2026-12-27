import React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import {
   Form,
   FormControl,
   FormField,
   FormItem,
   FormLabel,
   FormMessage,
} from '../components/ui/form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { useForm } from 'react-hook-form'
import { newsLatterZodSchema } from '@/lib/validation/contact'
import z from 'zod'
import { Loader2 } from 'lucide-react'

const NewsLatter = () => {
   const form = useForm<z.infer<typeof newsLatterZodSchema>>({
      resolver: zodResolver(newsLatterZodSchema,),
      defaultValues: {
         number: ''
      }
   })
   const { handleSubmit, control } = form;
   const isPending = form.formState.isSubmitting

   async function onSubmit(values: z.infer<typeof newsLatterZodSchema>) {
      await new Promise((res) => setTimeout(res, 2500));
      try {
         if (values) {
            toast.success('Ainda estou trabalhando nisso');
         }
      } catch (error) {
         console.error("Form submission error", error);
      }
   }
   return (
      <Form {...form}>
         <form onSubmit={handleSubmit(onSubmit)} className="mx-auto mt-6 w-full max-w-md space-y-3">
            <div className="space-y-1 text-center">
               <h2 className="text-base font-semibold">
                  Seja notificado sobre novas inscrições
               </h2>
               <p className="text-sm text-muted-foreground">
                  Introduza o seu número de telefone para receber actualizações.
               </p>
            </div>
            <FormField
               control={control}
               name='number'
               render={({ field, fieldState }) => (
                  <FormItem className="sm:w-full">
                     <FormLabel>Número de telefone</FormLabel>
                     <FormControl>
                        <Input
                           {...field}
                           type="tel"
                           placeholder="+244 923 000 000"
                           className="h-11"
                        />


                     </FormControl>
                     <FormMessage />
                  </FormItem>
               )}
            />


            <p className="text-center text-xs text-muted-foreground">
               O seu contacto será utilizado apenas para comunicar novidades
               sobre os Exames de Acesso.
            </p>
            <Button type="submit" disabled={isPending} className="h-11 shrink-0">
               {isPending ? <Loader2 className='animate-spin' /> : 'Notificar-me'}

            </Button>
         </form>
      </Form>
   )
}

export default NewsLatter
