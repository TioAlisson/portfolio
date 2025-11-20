import Image, { StaticImageData } from "next/image";
import Current from "../../icons/Current";
import GithubSolid from "../../icons/GithubSolid";
import Item from "./Item";
import Link from "next/link";
import { useTranslations } from "next-intl";
import useBreakpointMatch from "@/app/[locale]/hooks/useScreen";

interface CardExperienceProps {
  image: string | StaticImageData;
  alt: string;
  titleCard: string;
  linkRepository: string;
  linkDemo: string;
  description: string;
  tags: string[];
}

export default function CardExperience({ image, alt, titleCard, linkRepository, linkDemo, description, tags }: CardExperienceProps) {

  const t = useTranslations('About.Project');
  const animationLink = `relative pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full`
  const isLargeScreen = useBreakpointMatch(400, 'min');

  return (
    <div>
      <Image src={image} alt={alt} width={435} height={325} className="w-full h-42 object-center object-cover rounded-t-xl" />
      <div className="bg-purple px-4 py-2 min-h-60">
        <h2 className="text-xl font-semibold text-primary">{titleCard}</h2>
        <div className={`flex justify-between my-2 text-primary ${!isLargeScreen ? 'text-sm' : ''}`}>
          <Link href={linkDemo} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 cursor-pointer ${animationLink}`}>
            <Current />
            <p>{t('nameDemo')}</p>
          </Link>
          <Link href={linkRepository} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 cursor-pointer ${animationLink}`}>
            <GithubSolid />
            <p>{t('nameRepository')}</p>
          </Link>
        </div>
        <p className="text-primary line-clamp-2 mb-6">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Item key={tag} name={tag} />
          ))}
        </div>
      </div>
    </div>
  );
}