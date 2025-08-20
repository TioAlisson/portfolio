interface CardExperienceProps {
  image: string | StaticImageData;
  alt: string;
}

import Image, { StaticImageData } from "next/image";
import Current from "../../icons/Current";
import GithubSolid from "../../icons/GithubSolid";
import Item from "./Item";

export default function CardExperience({ image, alt }: CardExperienceProps) {

  const animationLink = `relative pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full`

  return (
    <div>
      <Image src={image} alt={alt} className="w-full h-44 object-center object-cover rounded-t-xl" />
      <div className="bg-purple px-4 py-2">
        <h2 className="text-xl font-semibold text-primary">Photo Test</h2>
        <div className="flex gap-10 my-2 text-primary">
          <div className={`flex items-center gap-2 cursor-pointer ${animationLink}`}>
            <Current />
            <p>Repositório</p>
          </div>
          <div className={`flex items-center gap-2 cursor-pointer ${animationLink}`}>
            <GithubSolid />
            <p>Demo</p>
          </div>
        </div>
        <p className="text-primary min-h-[82px]">
          Aplicação de chat em tempo real com autenticação via Github.
        </p>
        <div className="flex flex-wrap gap-2">
          <Item name="Next.js" />
          <Item name="React" />
          <Item name="Tailwind" />
          <Item name="MySQL" />
          <Item name="TypeScript" />
          <Item name="PHP" />
        </div>
      </div>
    </div>
  );
}