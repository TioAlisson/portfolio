'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import CardTimeline from './CardTimeline';

import { useTranslations } from 'next-intl';

interface TimelineProps {
    icon: string;
    year: string;
    paragraph: string;
}


export default function SlideTimeline() {

    const t = useTranslations('About.Experience');
    const timeline = t.raw('timeline') as TimelineProps[];

    return (
        <div>
            <Swiper
                spaceBetween={10}
                slidesPerView={1}
                loop={false}
                breakpoints={{
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 10,
                    },
                }}
            >
                {timeline.map((item, index) => (
                    <SwiperSlide key={index}>
                        <CardTimeline
                            icon={item.icon}
                            year={item.year}
                            paragraph={item.paragraph}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
