import { GatsbyImage, getImage } from "gatsby-plugin-image";

export function TeacherCard({ name, role, photo }: any) {
   const dados = photo?.childImageSharp?.gatsbyImageData;
   const imagem = dados ? getImage(dados) : undefined;

   return (
      <figure className="w-56 shrink-0 md:w-72">
         <div className="aspect-4/5 overflow-hidden rounded-3xl bg-[#07123A]/10">
            {imagem && <GatsbyImage image={imagem} alt={name} className="h-full w-full" />}
         </div>
         <figcaption className="mt-4">
            <p className="text-xl font-bold leading-tight">{name}</p>
            <p className="opacity-70">{role}</p>
         </figcaption>
      </figure>
   );
}