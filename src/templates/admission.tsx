import React from 'react'
import PageHeader from '@/components/layout/banner'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { StaticImage } from 'gatsby-plugin-image'
import { Topicos } from '@/feature/exame/topics'
import { HeadFC, Link } from 'gatsby'
import { Hero } from '@/feature/exame/hero'
import { SEO } from '@/components/seo/seo'
import { Inscricoes } from '@/feature/exame/Inscricoes'

const data = new Date()

const faq = [
   { value: "quem", q: "Quem pode participar do Exame de Acesso da UAN?", a: "Podem participar do exame acesso estudantes que concluíram o ensino médio (ou equivalente) e desejam ingressar em um dos cursos de graduação oferecidos pela universidade." },
   { value: "docs", q: "Quais documentos são necessários para a inscrição?", a: "Certificado de habilitações Original do B.I. ou PassaporteDeclaração de Serviço para os candidatos trabalhadores.Documento militar ou da polícia, caso seja militar ou polícia.Atestado da situação Militar Regularizada para os candidatos em idade militarPagar uma taxa de inscrição" },
   { value: "como", q: "Como faço a minha inscrição?", a: "A inscrição pode ser realizada presencialmente em postos indicados pela IMETR ou online, conforme as orientações divulgadas no edital do ano em questão." },
   { value: "taxa", q: "Qual é o valor da taxa de inscrição?", a: "O valor da taxa de inscrição é definido anualmente e informado no edital. Certifique-se de pagar dentro do prazo para garantir a inscrição." },
   { value: "edital", q: "Onde posso encontrar o edital do exame?", a: "O edital é disponibilizado no site oficial da Universidade Agostinho Neto ou em comunicados impressos e digitais da instituição." },
   { value: "quando", q: "Quando e onde as provas serão realizadas?", a: "A data e horário das provas são divulgados no edital, o local é no Campus Universitário, junto ao Estádio 11 de Novembro em Camama. É importante verificar essas informações com antecedência e chegar ao local com pelo menos 1 hora de antecedência." },
   { value: "curso", q: "Posso mudar de curso depois de me inscrever?", a: "Alterações no curso escolhido só são permitidas durante o período de inscrição e após efectuar o pagamento." },
]


export default function AdmissionPage() {
   return (
      <section className='bg-white'>
         <PageHeader title={`Exame de acesso - ${data.getFullYear()}`} subTitle='Sobre Exame de acesso - Admissão'
            videoUrl='/videos/exame.mp4' videoPoster='/videos/exame.png' />
         <Hero />
         <Inscricoes />
         <div className="container py-25 space-y-12">
            <Topicos />
            <div className="text-white grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
               <div>
                  <StaticImage
                     src="../images/exame.png"
                     alt="Candidatos a fazer o exame de acesso numa sala da IMETRO"
                     className="aspect-4/3 w-full rounded-md object-cover"
                  />
               </div>

               {/* Direita */}
               <div>
                  <h2 className="font-(family-name:--font-display) text-3xl font-bold tracking-tight text-[#0B2A5B]">
                     Sobre o Exame de Acesso
                  </h2>
                  <p className="mt-4 max-w-prose leading-relaxed text-[#0B2A5B]/75">
                     É a etapa que garante que quem entra tem a base necessária para acompanhar
                     os cursos de graduação da UAN. Todos os candidatos fazem provas nas
                     disciplinas da área que escolheram.
                  </p>

                  <h3 className="mt-12 font-(family-name:--font-display) text-xl font-bold text-[#0B2A5B]">
                     Perguntas frequentes
                  </h3>

                  <Accordion type="single" collapsible defaultValue="quem" className="mt-4 w-full">
                     {faq.map((item) => (
                        <AccordionItem key={item.value} value={item.value} className="border-[#0B2A5B]/15">
                           <AccordionTrigger className="py-5 text-left text-base font-medium text-[#0B2A5B] hover:no-underline">
                              {item.q}
                           </AccordionTrigger>
                           <AccordionContent className="pb-5 leading-relaxed text-[#0B2A5B]/75">
                              {item.a}
                              <div>
                                 {item.value === 'como' ? (<Link className='my-4 font-bold' to='/incrições'>Editorial</Link>) : null}

                              </div>
                           </AccordionContent>
                        </AccordionItem>
                     ))}
                  </Accordion>
               </div>
            </div>
         </div>
      </section>
   )
}
export const Head: HeadFC = () => <SEO title={`Exame de acesso - ${data.getFullYear()}`} keyWords={['Exame de acesso', 'Exame de admição', 'IMETRO',]} />