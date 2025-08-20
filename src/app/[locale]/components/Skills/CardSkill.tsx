'use client'

import React from 'react';
import { useTheme } from '../../hooks/useTheme';

interface CardSkillProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
}

const themeColors = {
  light: {
    bgColor: '#f9fafb',
    colorStart: '#070707',
    colorEnd: '#687aff'
  },
  dark: {
    bgColor: '#131219',
    colorStart: '#d1d5db',
    colorEnd: '#a5b4fc'
  }
};

export default function CardSkill({ icon, title, description }: CardSkillProps) {
  const { theme } = useTheme();
  const colors = themeColors[theme as keyof typeof themeColors];

  return (
    <div 
      className="text-primary pt-10 pb-8 px-4 rounded-[6px] border-4 border-transparent
      [animation:rotate_2.5s_linear_infinite]
      [background:linear-gradient(var(--bg-color),var(--bg-color))_padding-box,linear-gradient(var(--angle),var(--color-start),var(--color-end))_border-box]"
      style={{
        '--bg-color': colors.bgColor,
        '--color-start': colors.colorStart,
        '--color-end': colors.colorEnd
      } as React.CSSProperties}
    >
      <div className="icon">{icon}</div>
      <h2 className="mt-5 mb-2 font-semibold text-xl">{title}</h2>
      <p className="text-justify line-clamp-4">{description}</p>
    </div>
  );
};