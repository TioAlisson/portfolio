import { useTranslations } from "next-intl";
import SlideTimeline from "./SlideTimeline";

export default function Timeline() {

  const t = useTranslations('About.Experience');

  return (
    <div>
      <div className='text-reverse mb-20'>
        <p className='tracking-[.35em]'>{t('myHistory')}</p>
        <h2 className='font-bold text-3xl'>{t('lineTemp')}</h2>
        <span className='rounded-md mt-4 h-[6px] w-48 bg-purple block'></span>
      </div>
      <SlideTimeline />
    </div>
  );
}