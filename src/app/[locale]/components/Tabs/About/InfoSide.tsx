'use client'

import Download from '../../icons/Download';
import useScreen from '../../../hooks/useScreen';
import { useState, useEffect, ElementType } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

interface InfoItem {
    icon?: ElementType;
    label?: string;
    value?: string;
}

interface InfoSideProps { infoItems?: InfoItem[]; }

export default function InfoSide({ infoItems = [] }: InfoSideProps) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);
    const isSmallScreen = useScreen(412, 'max');

    const buttonContainerClass = "mx-auto mt-8 rounded-4xl bg-primary text-reverse group transition-all duration-300 ease-in-out block w-fit h-[52px] overflow-y-hidden border-2 border-trasparent hover:bg-roxo hover:border-primary px-8 font-semibold";
    const innerDivClass = "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] transform -translate-y-[48px] group-hover:translate-y-0";
    const spanClass = "flex items-center justify-center h-[48px] uppercase text-sm";
    const t = useTranslations('Hero');

    return (
        <div className="bg-reverse text-primary rounded-xl p-6 lg:p-10 my-12 lg:my-12">
            {infoItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                    <div
                        key={index}
                        className="info-item-border flex items-center gap-5 border-b-2 pb-3 mb-3"
                    >
                        {IconComponent && (
                            <div>
                                <IconComponent width={40} />
                            </div>
                        )}
                        <div>
                            {item.label && <p>{item.label}</p>}
                            {item.value && (
                                <h2 className={
                                    item.label === 'Email' && mounted
                                        ? (isSmallScreen ? 'text-xs' : 'text-md')
                                        : ''
                                }>
                                    {item.value}
                                </h2>
                            )}
                        </div>
                    </div>
                );
            })}

             <div>
              <Link 
                href="AlissonAssis.pdf" 
                download
                rel="noopener noreferrer"
                target='_blank' 
                className={buttonContainerClass} >
                <div className={innerDivClass} >
                  <span className={spanClass}>
                    <Download width={20} />
                  </span>
                  <span className={spanClass}>
                    {t('btnDownload')}
                  </span>
                </div>
              </Link>
            </div>
        </div>
    );
}