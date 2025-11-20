import { useTranslations } from "next-intl";
import Link from "next/link";

interface EducationItem {
  institution: string;
  course: string;
  period: string;
  description: string;
  project: string;
}

interface EducationProps {
  data: EducationItem[];
  interests?: string;
}

export const TextEducation = ({ data, interests }: EducationProps) => {
  const t = useTranslations("About.Education");

  return (
    <div>
      {data.map((item, index) => (
        <div key={index} className="mt-5">
          <h2 className="font-bold text-lg">{item.course}</h2>
          <h3 className="text-purple font-bold mt-1">{item.period}</h3>
          <p className="mt-5">
            {item.description}
            <Link
              href="https://cedup-next.vercel.app/"
              rel="noopener noreferrer"
              target="_blank"
              className="relative text-blue-600 after:content-[''] after:absolute after:left-0 
               after:bottom-0 after:h-[2px] after:w-0 after:bg-blue-600 
               after:transition-all after:duration-300 hover:after:w-full uppercase"
            >
              {item.project}
            </Link>
          </p>
        </div>
      ))}

      {interests && (
        <div className="mt-8">
          <h2 className="font-bold text-lg">
            {t("additionalInterestsLabel")}{" "}
            <span className="font-normal text-md">{interests}</span>
          </h2>
        </div>
      )}
    </div>
  );
};