import { useTranslations } from "next-intl";
import Link from "next/link";

interface Project {
  text: string;
  url: string;
}

interface EducationItem {
  institution: string;
  course: string;
  period: string;
  description: string;
  project?: Project;
}

interface EducationProps {
  data: EducationItem[];
  interests?: string;
}


export const TextEducation = ({ data, interests }: EducationProps) => {
  const t = useTranslations('Education');

  return (
    <div>
      {data.map((item, index) => (
        <div key={index} className={index > 0 ? "mt-5" : ""}>
          <h2 className="font-bold text-lg">
            {item.course} - {item.institution}
          </h2>
          <h3 className="text-purple font-bold">{item.period}</h3>
          <p className="mt-5">
            {item.project ? (
              <>
                {item.description.split(item.project.text)[0]}
                <Link
                  href={item.project.url}
                  target="_blank"
                  className="relative inline-block text-blue-600 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full uppercase"
                >
                  {item.project.text}
                </Link>
                {item.description.split(item.project.text)[1]}
              </>
            ) : (
              item.description
            )}
          </p>
        </div>
      ))}

      {interests && (
        <div className="mt-9">
          <h2 className="font-bold text-lg">
            {t('additionalInterestsLabel')}{" "}
            <span className="font-normal text-md">{interests}</span>
          </h2>
        </div>
      )}
    </div>
  );
};