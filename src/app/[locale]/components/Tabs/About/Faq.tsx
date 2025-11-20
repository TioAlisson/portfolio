'use client'

import { useState } from 'react';
import InfoFaq from './InfoFaq';
import { useTranslations } from 'next-intl';

interface FormField {
    title: string;
    description: string;
}

export default function Faq() {

    const t = useTranslations('About.AboutMe');
    const cards = t.raw('card') as FormField[];
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const handleToggle = (index: number | null) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className='pt-4'>
            {cards.map((item, index) => (
                <InfoFaq
                    key={index}
                    title={item.title}
                    message={item.description}
                    index={index}
                    openIndex={openIndex}
                    setOpenIndex={handleToggle}
                />
            ))}
        </div>
    );
}
