import React from 'react'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Form, FormControl, FormDescription, FormField, FormMessage, FormLabel, FormItem } from "../components/ui/form"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { createadmitionExameZodSchema } from '../lib/validation/registation'
import { clientEnv } from '../config/env'
import { navigate } from 'gatsby'
import { FLASH_MESSAGE } from '../constants/flash-menssage'
import { FileDropzone } from '../components/shared/file-dropzone'
import { TAcademicFaculty } from '@/types'
import Selector from '@/components/shared/selector'
import SubmitButton from '@/components/shared/submit-button'

type TProps = {
   academicFalcultyId: string
   falcultys?: TAcademicFaculty[]
}

export default function AdmitionExameForm({ academicFalcultyId, falcultys }: TProps) {
   const falcultyList = falcultys?.map((f) => ({
      id: f.id,
      value: f.id,
      label: f.title
   }))

   const form = useForm<z.infer<typeof createadmitionExameZodSchema>>({
      resolver: zodResolver(createadmitionExameZodSchema,),
      defaultValues: {
         biNumber: '',
         email: '',
         phoneNumber: '',
         academicFalcultyId: academicFalcultyId || 'd',
         gradeDeclarationFile: []
      }
   })
   const { handleSubmit, control } = form;

   async function onSubmit(values: z.infer<typeof createadmitionExameZodSchema>) {
      try {
         const formData = new FormData();
         formData.append("biNumber", values.biNumber);
         formData.append("email", values.email);
         formData.append("phoneNumber", values.phoneNumber);
         formData.append("academicFalcultyId", values.academicFalcultyId);

         if (values.gradeDeclarationFile) {
            values.gradeDeclarationFile.forEach((file, index) => {
               formData.append("gradeDeclarationFile", file);
            });
         }

         for (let pair of formData.entries()) {
         }
         const result = await fetch(`${clientEnv.GATSBY_API_BASE_URL}/admission-exame`, {
            method: "POST",
            body: formData,
         });
         if (!result.ok) {
            // toast.warning("Falha ao enviar o formulário");
            console.error('Falha ao enviar o formulário')
         }
         const res = await result.json()
         if (!res.success) {
            toast.error(res.message)
            return
         }
         navigate(`/candidatura/resultado?exameId=${res.data.exameId}`)

         toast.success(FLASH_MESSAGE.CREATED_SUCCESSFULLY);
      } catch (error) {
         console.error("Form submission error", error);
         // toast.error("Ocorreu um erro ao submeter o formulario por favor tente de novo");
      }
   }
   const loading = form.formState.isSubmitting

   return (
      <Form {...form}>
         <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8 max-w-3xl mx-auto py-10"
         >
            <div className="flex items-center gap-4">
               <FormField
                  control={control}
                  name='biNumber'
                  render={({ field }) => (
                     <FormItem className="w-full">
                        <FormLabel>Número do bilhete de indentida</FormLabel>
                        <FormControl>
                           <Input {...field} className='bg-white' placeholder="Digite o BI" />
                        </FormControl>
                        <FormDescription>O seu nome sera preachido atomaticamento</FormDescription>
                        <FormMessage />
                     </FormItem>
                  )}
               />
               <FormField
                  control={control}
                  name='phoneNumber'
                  render={({ field }) => (
                     <FormItem className="w-full">
                        <FormLabel>Número de telefone</FormLabel>
                        <FormControl>
                           <Input {...field} className='bg-white' placeholder="(+244) 923456789" />
                        </FormControl>
                        <FormDescription>Seu número de telefone</FormDescription>
                        <FormMessage />
                     </FormItem>
                  )}
               />
            </div>
            <FormField
               control={control}
               name='email'
               render={({ field }) => (
                  <FormItem className="w-full">
                     <FormLabel>Email</FormLabel>
                     <FormControl>
                        <Input {...field} className='bg-white' placeholder="exemplo@gmail.com" />
                     </FormControl>
                     <FormDescription></FormDescription>
                     <FormMessage />
                  </FormItem>
               )}
            />
            {academicFalcultyId && (
               <>
                  {falcultyList && (
                     <FormField
                        control={control}
                        name='academicFalcultyId'
                        render={({ field }) => (
                           <FormItem className="w-full">
                              <FormLabel>Faculdade</FormLabel>
                              <FormControl>
                                 <Selector formField={field} options={falcultyList} className='w-full bg-white text-black' placeholder="Masculino/Feninino" />
                              </FormControl>
                              <FormDescription></FormDescription>
                              <FormMessage />
                           </FormItem>
                        )}
                     />
                  )}
               </>
            )}
            <FormField
               control={control}
               name='gradeDeclarationFile'
               render={({ field, fieldState }) => (
                  <FormItem className="w-full">
                     <FormLabel>Declaração de nota</FormLabel>
                     <FormControl>
                        <FileDropzone
                           value={field.value}
                           onChange={field.onChange}
                           accept="documents"
                           maxSizeMB={5}
                           label="Declaração de notas"
                           error={fieldState.error?.message}
                        />
                     </FormControl>
                     <FormDescription></FormDescription>
                     <FormMessage />
                  </FormItem>
               )}
            />
            <SubmitButton submitState='idle' />
         </form>
      </Form>
   )
}