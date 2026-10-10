import React, { useState } from 'react'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Form, FormControl, FormDescription, FormField, FormMessage, FormLabel, FormItem } from "../components/ui/form"
import { clientEnv } from '../config/env'
import { navigate } from 'gatsby'
import { paymentZodSchema } from '../lib/validation/payment'
import SubmitButton from '../components/shared/submit-button'
import { FLASH_MESSAGE } from '../constants/flash-menssage'
import { FileDropzone } from '../components/shared/file-dropzone'

type TProps = {
   studentId: string
   paymentId: string
}
type SubmitState = 'idle' | 'loading' | 'success' | 'error'

export default function PaymentForm({ studentId, paymentId }: TProps) {

   const [submitState, setSubmitState] = useState<SubmitState>('idle');

   const form = useForm<z.infer<typeof paymentZodSchema>>({
      resolver: zodResolver(paymentZodSchema,),
      defaultValues: {
         studentId,
         paymentId,
         invoice: []
      }
   })
   const { handleSubmit, control } = form;

   async function onSubmit(values: z.infer<typeof paymentZodSchema>) {
      setSubmitState('loading')
      try {
         const formData = new FormData();
         formData.append("candidateId", values.studentId);
         formData.append("paymentId", values.paymentId);

         if (values.invoice) {
            values.invoice.forEach((file, index) => {
               formData.append("invoice", file);
               // ou:
               // formData.append(`files[${index}]`, file);
            });
         }

         for (let pair of formData.entries()) {
            // console.log(pair[0], pair[1]);
         }
         const url = `${clientEnv.GATSBY_API_BASE_URL}/payments/invoice/${paymentId}/student/${studentId}`;

         const result = await fetch(url, {
            method: "POST",
            body: formData,
         });
         const res = await result.json()

         if (!result.ok || !res.success) {
            setSubmitState('error')
            toast.error(res.message)
            setTimeout(() => setSubmitState('idle'), 3000)
            return
         }
         setSubmitState('success')
         toast.success(FLASH_MESSAGE.CREATED_SUCCESSFULLY)
         setTimeout(() => navigate('/exames-de-acesso/listas'), 2000)
      } catch (error) {
         console.error(error)
         setSubmitState('error')
         setTimeout(() => setSubmitState('idle'), 3000)
      }
   }

   return (
      <Form {...form}>
         <form
            onSubmit={handleSubmit(onSubmit)}
            id='form-123'
            className="h-80 pr-4.75 lg:pr-0"
         >

            <FormField
               control={control}
               name='invoice'
               render={({ field, fieldState }) => (
                  <FormItem className="sm:w-full">
                     <FormLabel>Recibo do pagamento</FormLabel>
                     <FormControl>
                        <FileDropzone
                           value={field.value}
                           onChange={field.onChange}
                           accept="documents"
                           maxSizeMB={5}
                           error={fieldState.error?.message}
                        />
                     </FormControl>
                     <FormDescription></FormDescription>
                     <FormMessage />
                  </FormItem>
               )}
            />

            <SubmitButton submitState={submitState} />
         </form>
      </Form>
   )
}