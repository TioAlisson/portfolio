import Link from "next/link";
import CardExperience from "../Experience/CardExperience";
import Teste from "../../../../../../public/Teste.jpg"

export default function ContentTabThree() {
  return (
    <div>
      <div>
        <h1 className="text-4xl uppercase font-bold">Projetos</h1>
        <p className="mt-5 mb-6 line-clamp-6">Durante o estágio na Loop3, estive envolvido no desenvolvimento de vários projetos utilizando tecnologias modernas como Next.js, React, Tailwind CSS, TypeScript. Também de forma independente, realizei alguns projetos pessoais com o objetivo de aprofundar meus conhecimentos e testar novas funcionalidades, sempre buscando aprimorar minhas técnicas e práticas de desenvolvimento.</p>
        <div>
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold">My Projects</h2>
            <Link href="#" className="bg-purple p-2 rounded-md font-semibold text-primary">View All Projects</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 ms-auto mt-8">
            <CardExperience
              image={Teste}
              alt="Image Projects"
            />
            <CardExperience
              image={Teste}
              alt="Image Projects"
            />
          </div>
        </div>
      </div>
    </div>
  );
}