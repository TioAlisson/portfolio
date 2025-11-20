'use client';

import React from 'react';
import ListIcons from './ListIcons';

interface CardSkillProps {
  icon: string;
  title?: string;
  description?: string;
}

export default function CardSkill({ icon, title, description }: CardSkillProps) {
  const border = `text-primary pt-10 pb-8 px-4 rounded-[6px] border-4 border-transparent 
    [animation:rotate_2.5s_linear_infinite]
    [background:linear-gradient(var(--bg-color),var(--bg-color))_padding-box,linear-gradient(var(--angle),var(--color-start),var(--color-end))_border-box]`;

  return (
    <div className={border}>
      <ListIcons
        icon={icon}
        title={title}
        className="w-[38px] h-[38px]"
      />
      <h2 className="mt-5 mb-2 font-semibold text-xl">{title}</h2>
      <p className="text-justify line-clamp-4">{description}</p>
    </div>
  );
};