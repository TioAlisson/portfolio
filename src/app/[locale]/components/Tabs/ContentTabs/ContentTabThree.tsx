import Link from "next/link";
import CardExperience from "../Experience/CardExperience";
import { useTranslations } from "next-intl";
import { CardItems } from "@/app/[locale]/project/CardItems";
import Current from "../../icons/Current";

export default function ContentTabThree() {

  const t = useTranslations('Hero');
  const tb = useTranslations('About.Project');
  const descriptions = t.raw('descriptions') as { [key: string]: string };

  const buttonContainerClass = "group transition-all duration-300 ease-in-out block w-fit h-[44px] overflow-y-hidden rounded-md hover:bg-reverse hover:text-primary border-2 border-reverse rounded-lg px-8 py-0 font-semibold mx-auto mt-3 lg:mt-0";
  const innerDivClass = "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] transform -translate-y-[40px] group-hover:translate-y-0";
  const spanClass = "flex items-center justify-center h-[40px]";


  return (
    <div>
      <div>
        <h1 className="text-4xl uppercase font-bold">{tb('title')}</h1>
        <p className="mt-5 mb-6 line-clamp-3">{tb('subtitle')}</p>
        <div>
          <div className="sm:flex justify-between items-center">
            <h2 className="text-center sm:text-start text-3xl font-bold uppercase sm:normal-case">{tb('myProject')}</h2>
            <div className="border-2 border-transparent">
              <Link href="/project" rel="noopener noreferrer" className={buttonContainerClass} >
                <div className={innerDivClass} >
                  <span className={spanClass}>
                    <Current width={20} />
                  </span>
                  <span className={spanClass}>
                    {tb('viewProject')}
                  </span>
                </div>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 ms-auto mt-8">
            {CardItems.map((project) => {
              const description = descriptions[project.key];
              return (
                <CardExperience
                  key={`${project.key}`}
                  image={project.image}
                  alt={project.name}
                  titleCard={project.name}
                  linkDemo={project.linkDemo}
                  linkRepository={project.linkRepository}
                  description={description || "Descrição não disponível."}
                  tags={project.tags}
                />
              );
            })}

          </div>
        </div>
      </div>
    </div>
  );
}