import CardContent from "../About/CardContent";
import Faq from "../About/Faq";
import useScreen from '../../../hooks/useScreen';
import { useTranslations } from "next-intl";

interface FormField {
  icon: string;
  title: string;
  description: string;
}

export default function ContentTabOne() {

  function getCardBgClass(index: number) {
    const pattern = ['bg-purple', 'bg-reverse', 'bg-reverse', 'bg-purple'];
    return pattern[index % pattern.length];
  }
  const t = useTranslations('About.AboutMe');
  const cards = t.raw('card') as FormField[];
  const isMdUp = useScreen(768, 'min');

  return (
    <div>
      <div>
        <h1 className="text-4xl uppercase font-bold">{t('title')}</h1>
        <p className="mt-5 mb-6 line-clamp-6">{t('subtitle')}</p>
      </div>
      <div>
        <h2 className="text-3xl font-bold mb-5">{t('ido')}</h2>
        {!isMdUp && <Faq />}
        {isMdUp && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((item, index) => (
              <CardContent
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
                className={`${getCardBgClass(index)}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}