import UseTypewriter from "../hooks/useTypewriter";
import Button from "./Button";
import IconList from "./IconList";
import { useTranslations } from 'next-intl';

interface WordObject { phrase: string; }

export default function Hero() {
  const t = useTranslations('Hero');
  const wordsAnimateObjects = t.raw('wordsAnimate') as WordObject[];
  const wordsForTypewriter = wordsAnimateObjects.map(item => item.phrase);

  return (
    <div className="relative h-dvh text-primary text-center container mx-auto">
      <div className="w-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <h1 className="text-5xl lg:text-8xl font-semibold">
          {t('title')}
        </h1>
        <div className="mt-4 mb-6 lg:mt-4 lg:mb-6 text-base md:text-lg">
          <p>{t('subtitle')} <UseTypewriter words={wordsForTypewriter} /> </p>
        </div>
        <Button shouldChangeButton={true} useOptions={true} />
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex gap-4 cursor-pointer">
          <IconList />
        </div>
      </div>
    </div>
  );
}