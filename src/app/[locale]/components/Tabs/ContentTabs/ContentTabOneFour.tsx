import { useTranslations } from "next-intl";
import Timeline from "../About/Timeline";

export default function ContentTabFour() {

  const t = useTranslations('About.Experience');

  return (
    <div>
      <h1 className="text-4xl uppercase font-bold">{t('title')}</h1>
      <p className="mt-5 mb-6 line-clamp-6"><span className="font-bold text-purple">{t('subtitleColor')}</span>{t('subtitle')}</p>
      <div>
        <Timeline />
      </div>
    </div>
  );
}