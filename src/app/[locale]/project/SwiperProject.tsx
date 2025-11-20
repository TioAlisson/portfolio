"use client";

import { useRef, useState } from 'react';

import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';

import useBreakpointMatch from '../hooks/useScreen';
import { handleNextSlide, handlePrevSlide } from './swiperUtils';
import Image from 'next/image';
import { projects } from '../components/projects';
import { CarouselControls } from './CarouselControls';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Current from '../components/icons/Current';
import GithubSolid from '../components/icons/GithubSolid';

export default function SwiperProject() {
    const t = useTranslations('About.Project');
    const th = useTranslations('Hero.descriptions');
    const [activeIndex, setActiveIndex] = useState(0);
    const [highlightedSlot, setHighlightedSlot] = useState(0);

    const isSmallScreen = useBreakpointMatch(500, 'min');
    const swiperRef = useRef<SwiperClass | null>(null);
    const styleButton = `w-fit cursor-pointer p-3 text-primary uppercase rounded-xl border-2 border-primary bg-reverse shadow-[0_8px_0_0_currentColor] transition-all ease-in-out duration-500 hover:shadow-[0_4px_0_0_currentColor] hover:translate-y-2 group select-none`
    const animationLink = `relative pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full`

    const loopedProjects = [...projects, ...projects];
    const activeProject = loopedProjects[activeIndex + highlightedSlot];

    return (
        <div className="relative py-14 lg:py-20">
            <div className="relative grid grid-cols-12 items-center px-5">
                <div className={`inline-block lg:hidden ${styleButton} ${isSmallScreen ? "" : "col-start-5 justify-self-end"}`}
                    onClick={() => handlePrevSlide(swiperRef, highlightedSlot, setHighlightedSlot)}
                >
                    <svg
                        width="32"
                        height="32"
                        viewBox="0 0 32 32"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                        className="rotate-180"
                    >
                        <path
                            d="M2 16C2 18.7689 2.82109 21.4757 4.35943 23.778C5.89777 26.0803 8.08427 27.8747 10.6424 28.9343C13.2006 29.9939 16.0155 30.2712 18.7313 29.731C21.447 29.1908 23.9416 27.8574 25.8995 25.8995C27.8574 23.9416 29.1908 21.447 29.731 18.7313C30.2712 16.0155 29.9939 13.2006 28.9343 10.6424C27.8747 8.08427 26.0803 5.89777 23.778 4.35943C21.4757 2.82109 18.7689 2 16 2C12.287 2 8.72601 3.475 6.1005 6.1005C3.475 8.72601 2 12.287 2 16ZM8 15H20.15L14.57 9.393L16 8L24 16L16 24L14.57 22.573L20.15 17H8V15Z"
                            fill="currentColor"
                        />
                    </svg>
                </div>
                <div className={`${isSmallScreen ? "col-span-10 col-start-2 lg:col-span-11 lg:col-start-2" : "col-span-12 order-2 mt-8 lg:mt-0"}`}>
                    <Swiper
                        modules={[Navigation]}
                        rewind={true}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                        onSlideChange={(swiper) => {
                            setActiveIndex(swiper.realIndex);
                        }}
                        onSliderMove={(swiper) => {
                            setActiveIndex(swiper.realIndex);
                            setHighlightedSlot(0);
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                                slidesPerGroup: 1,
                                spaceBetween: 0,
                            },
                            500: {
                                slidesPerView: 2,
                                slidesPerGroup: 2,
                                spaceBetween: 20,
                            },
                            1000: {
                                slidesPerView: 4,
                                slidesPerGroup: 4,
                                spaceBetween: 2,
                                centeredSlides: false,
                            },
                        }}
                    >
                        {loopedProjects.map((project, index) => {
                            const targetActiveIndex = activeIndex + highlightedSlot;
                            const isActive = index === targetActiveIndex;

                            return (
                                <SwiperSlide key={index}>
                                    <div className={`transition-all duration-500 ease-in-out ${isActive ? 'opacity-100' : 'opacity-80'}`}>
                                        <div className="rounded-xl overflow-hidden">
                                            <Image
                                                priority
                                                width={435}
                                                height={385}
                                                src={project.image}
                                                alt={project.title}
                                                className={`w-full h-auto object-contain ${isActive ? 'scale-110' : 'scale-90 rounded-md'}`}
                                            />
                                        </div>

                                        <div className={`break-words ${isActive ? 'opacity-100 mt-6' : 'opacity-0'}`}>
                                            {activeProject && (
                                                <div>
                                                    <h2 className="text-3xl font-bold text-primary">
                                                        {activeProject.title}
                                                    </h2>
                                                    <p className="mx-auto text-lg text-primary/80 tracking-wide mt-4 mb-5 line-clamp-3 min-h-[84px]">
                                                        {th(activeProject.key)}
                                                    </p>
                                                    <div className="min-h-[64px]">
                                                        <div className="flex flex-wrap gap-2 mb-5">
                                                            {activeProject.tags?.map((tag) => (
                                                                <span key={tag} className="text-sm px-2 py-1 rounded-md bg-primary/10 text-primary ">
                                                                    {tag}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className='flex gap-8 text-primary'>
                                                        <Link href={activeProject.demo} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 cursor-pointer ${animationLink}`}>
                                                            <Current />
                                                            <p>{t('nameDemo')}</p>
                                                        </Link>
                                                        <Link href={activeProject.repository} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 cursor-pointer ${animationLink}`}>
                                                            <GithubSolid />
                                                            <p>{t('nameRepository')}</p>
                                                        </Link>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>
                <div className={`inline-block lg:hidden ${styleButton} ${isSmallScreen ? "" : "col-start-8"}`}
                    onClick={() => handleNextSlide(swiperRef, highlightedSlot, setHighlightedSlot)}
                >
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 16C2 18.7689 2.82109 21.4757 4.35943 23.778C5.89777 26.0803 8.08427 27.8747 10.6424 28.9343C13.2006 29.9939 16.0155 30.2712 18.7313 29.731C21.447 29.1908 23.9416 27.8574 25.8995 25.8995C27.8574 23.9416 29.1908 21.447 29.731 18.7313C30.2712 16.0155 29.9939 13.2006 28.9343 10.6424C27.8747 8.08427 26.0803 5.89777 23.778 4.35943C21.4757 2.82109 18.7689 2 16 2C12.287 2 8.72601 3.475 6.1005 6.1005C3.475 8.72601 2 12.287 2 16ZM8 15H20.15L14.57 9.393L16 8L24 16L16 24L14.57 22.573L20.15 17H8V15Z"
                            fill="currentColor"></path>
                    </svg>
                </div>

                <div className="hidden lg:inline-block">
                    <div className="absolute top-14 left-0 w-fit">
                        <p className="text-2xl uppercase font-semibold text-primary z-10 -rotate-90 -ms-2">Latest Works</p>
                    </div>

                    <CarouselControls
                        swiperRef={swiperRef}
                        highlightedSlot={highlightedSlot}
                        setHighlightedSlot={setHighlightedSlot}
                    />
                </div>
            </div>
        </div>
    );
}