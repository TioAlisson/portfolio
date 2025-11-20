import { TextEducation } from "../Education/TextEducation";
import { useTranslations } from 'next-intl';

export default function ContentTabTwo() {

  const t = useTranslations('About.Education');
  const educationData = t.raw('timeline'); 

  return (
    <div>
      <div>
        <h1 className="text-4xl uppercase font-bold">{t('title')}</h1>
        <p className="mt-5 mb-6 line-clamp-6">{t('introParagraph')}</p>
      </div>
      <div>
        <h2 className="text-3xl font-bold mb-5">{t('timelineTitle')}</h2>
        <TextEducation
          data={educationData}
          interests={t('interests')}
        />
      </div>
    </div>
  );
}