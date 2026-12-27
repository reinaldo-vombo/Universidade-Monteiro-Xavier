import React, { useEffect, useState } from 'react'
import { AdmissionHeader } from '@/components/layout/admission-header'
import { TAdmitionExame } from '@/types'
import { parseAsString, useQueryState } from 'nuqs'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import z from 'zod'
import SubmitButton from '@/components/shared/submit-button'
import { SubmitState } from '@/types/enum'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { api } from '@/lib/services/api'
import { revalidateTime } from '@/config/query'
import { useQuery } from '@tanstack/react-query'
import { SEO } from '@/components/seo/seo'
import { ResultError, ResultNotFound, ResultSkeleton } from '@/feature/exame/loading'
import { Button } from '@/components/ui/button'

export type PublicResult = Pick<
   TAdmitionExame,
   'id' | 'firstName' | 'middleName' | 'lastName' | 'academicFalcultyId' | 'exameResults' | 'passed' | 'fase'
>

export const ExameZodSchema = z.object({
   exameId: z.string({
      error: 'Id do exame é obrigatorio',
   }),
});

export default function ResultPage() {
   const [exameId, setExameId] = useQueryState('exameId', parseAsString)

   const form = useForm<z.infer<typeof ExameZodSchema>>({
      resolver: zodResolver(ExameZodSchema),
      defaultValues: { exameId: exameId || '' },
   })

   const { handleSubmit, control, reset } = form

   const {
      data: registo,
      isLoading,
      isFetching,
      isError,
      refetch,
   } = useQuery({
      queryKey: ['registo', exameId],
      queryFn: ({ signal }) => api.exames.byExameId(exameId!, signal),
      enabled: !!exameId,
      staleTime: revalidateTime.twoMinutes,
   })

   async function onSubmit(values: z.infer<typeof ExameZodSchema>) {
      const code = values.exameId.trim()
      reset({ exameId: code })

      if (code === exameId) {
         await refetch()
         return
      }

      await setExameId(code || null)
   }

   useEffect(() => {
      reset({ exameId: exameId || '' })
   }, [exameId, reset])

   return (
      <section className="min-h-screen bg-[#EEF2F8] pb-20">
         <AdmissionHeader
            title="Consulte o resultado do exame"
            description="Os resultados aparecem depois de conferidos e publicados pelo TIC."
            linkHref="/candidatura/lista-de-resultados"
            linkLabel="Ver listas"
         />

         <div className="mx-auto -mt-16 max-w-5xl px-5">
            <Form {...form}>
               <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="grid gap-5 items-center rounded-xl border-t-8 border-[#F2B21B] bg-white p-6 shadow-xl shadow-[#071A3D]/10 md:grid-cols-[1fr_auto] md:p-8"
               >
                  <FormField
                     control={control}
                     name="exameId"
                     render={({ field }) => (
                        <FormItem className="w-full">
                           <FormLabel>Código da candidatura</FormLabel>
                           <FormControl>
                              <Input {...field} className="text-black" placeholder="Ex: EXM-2023-001" />
                           </FormControl>
                           <FormDescription>
                              Introduza o código da sua candidatura.
                           </FormDescription>
                           <FormMessage />
                        </FormItem>
                     )}
                  />

                  <Button type="submit" disabled={isFetching}>
                     {isFetching ? 'A pesquisar...' : 'Consultar resultado'}
                  </Button>
               </form>
            </Form>

            <div className="mt-8" aria-live="polite">
               {isLoading ? (
                  <ResultSkeleton />
               ) : registo ? (
                  // <ResultDetails data={registo} />
                  <h1>hello</h1>
               ) : isError ? (
                  <ResultError onRetry={() => refetch()} isRetrying={isFetching} />
               ) : exameId ? (
                  <ResultNotFound code={exameId} />
               ) : null}
            </div>
         </div>
      </section>
   )
}
export const Head = () => <SEO title='Resultado do exame de ingresso' />