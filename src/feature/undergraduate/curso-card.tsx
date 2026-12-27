import * as React from "react";
import { Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { Curso } from "@/lib/hooks/queries/use-cursos";
import { Card } from "@/components/ui/expand-card";

const formatarPreco = (valor: number | null) =>
   valor == null
      ? "Preço sob consulta"
      : `${new Intl.NumberFormat("pt-PT", { useGrouping: true }).format(valor)} Kz / mês`;

export default function CursoCard({ curso }: { curso: Curso }) {
   const imagem = curso.image?.childImageSharp?.gatsbyImageData;
   const foto = imagem ? getImage(imagem) : undefined;
   const turnos = curso.shifts?.join(" · ") ?? "Turno a definir";

   // A primeira frase fica no card; o resto aparece ao abrir.
   const [resumo, ...resto] = curso.description.split(/(?<=\.)\s+/);

   return (
      <Card
         className="h-full"
         title={curso.name}
         description={resumo}
         media={foto && <GatsbyImage image={foto} alt={`Curso de ${curso.name}`} className="h-full w-full" />}
         avatar={<span className="text-[0.65rem] font-bold">{curso.departamento.acronym}</span>}
         meta={formatarPreco(curso.price)}
         status={turnos}
         action={
            <Link to={`/ensino/curso/${curso.slug}`} className="rounded-full bg-[#263c8f] px-4 py-2 text-sm font-semibold text-white">
               Ver
            </Link>
         }
         details={
            <div className="space-y-5 pt-4">
               {resto.length > 0 && <p className="leading-relaxed">{resto.join(" ")}</p>}
               <dl className="grid grid-cols-2 gap-4 border-t border-current/10 pt-4 text-sm">
                  {[
                     ["Grau", curso.degree],
                     ["Propina", formatarPreco(curso.price)],
                     ["Turnos", turnos],
                     ["Departamento", curso.departamento.title],
                  ].map(([rotulo, valor]) => (
                     <div key={rotulo}>
                        <dt className="opacity-60">{rotulo}</dt>
                        <dd className="font-semibold">{valor}</dd>
                     </div>
                  ))}
               </dl>
            </div>
         }
      />
   );
}