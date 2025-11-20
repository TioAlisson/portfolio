'use client'
import { useState } from 'react';
import ButtonSkill from "./ButtonSkill";
import CardSkill from "./CardSkill";
import { useTranslations } from "next-intl";
import useBreakpointMatch from '../../hooks/useScreen';

interface Skill {
  icon: string;
  title: string;
  description: string;
}

export default function Skills() {

  const [activeTab, setActiveTab] = useState<number>(1);
  const isMobile = useBreakpointMatch(768); 

  const t = useTranslations('Skills');

  const skillsData = {
    soft: t.raw('soft') as Skill[],
    hard: t.raw('hard') as Skill[]
  };

  const displayedSkills = isMobile
    ? skillsData[activeTab === 1 ? 'soft' : 'hard'].slice(0, 4)
    : skillsData[activeTab === 1 ? 'soft' : 'hard'];

  return (
    <section className="container mx-auto" id="skillSH">
      <div className="mb-20 mt-10 lg:mt-0">
        <h1 className="text-5xl text-primary font-semibold uppercase">{t('title')}</h1>
        <span className="w-28 h-2 bg-purple inline-block mt-4"></span>
      </div>  
      <div className="grid grid-cols-12">
        <div className="col-span-12 lg:col-span-11">
          <div className='flex justify-between'>
            <h1 className="text-4xl font-semibold text-primary">
               {activeTab === 1 ? t('softTitle') : t('hardTitle')}
            </h1>
            <div className='flex lg:hidden'>
              <ButtonSkill activeIndex={activeTab} setActiveIndex={setActiveTab} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-6">
            {displayedSkills.map((skill, index) => (
              <CardSkill
                key={index}
                icon={skill.icon}
                title={skill.title}
                description={skill.description}
              />
            ))}
          </div>
        </div>
        <div className="lg:col-span-1 place-content-center hidden lg:grid">
          <ButtonSkill activeIndex={activeTab} setActiveIndex={setActiveTab} />
        </div>
      </div>
    </section>
  );
}