import Image from 'next/image';

import GithubSolid from '../icons/GithubSolid';
import MySQL from '../icons/MySQL';
import Autonomy from '../icons/Autonomy';
import Proactivity from '../icons/Proactivity';
import Resilience from '../icons/Resilience';
import Support from '../icons/Support';
import Communication from '../icons/Communication';
import Discipline from '../icons/Discipline';
import Project from '../icons/Project';
import Experience from '../icons/Experience';
import Education from '../icons/Education';
import Development from '../icons/Development';
import Mentality from '../icons/Mentality';
import Quality from '../icons/Quality';
import Design from '../icons/Design';
import Loading from '../icons/Loading';
import Rocket from '../icons/Rocket';
import GlobeWeb from '../icons/GlobeWeb';
import Calendar from '../icons/Calendar';

interface ListIconsProps {
  icon: string;
  title?: string;
  className?: string;
}

export default function ListIcons({ icon, title, className }: ListIconsProps) {
  const ICONS: Record<string, React.ElementType> = {
    github: GithubSolid,
    mysql: MySQL,
    communication: Communication,
    support: Support,
    proactivity: Proactivity,
    resilience: Resilience,
    autonomy: Autonomy,
    discipline: Discipline,
    project: Project,
    experience: Experience,
    education: Education,
    development: Development,
    design: Design,
    mentality: Mentality,
    quality: Quality,
    loading: Loading,
    rocket: Rocket,
    globeWeb: GlobeWeb,
    calendar: Calendar
  };
  const IconComponent = ICONS[icon];

  if (IconComponent) {
    return <IconComponent className={className} />;
  }

  return (
    <Image
      src={`/${icon}.svg`}
      alt={`Ícone de ${title || icon}`}
      className={`${className}`}
      width={38}
      height={38}
    />
  );
}