"use client";

import { useState } from 'react';
import Link from "next/link";

import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';

import useBreakpointMatch from '../../hooks/useScreen';
import Image from 'next/image';
import Current from '../icons/Current';
import GithubSolid from '../icons/GithubSolid';
import { useTranslations } from 'next-intl';
import { projects } from '../projects';

export default function SwiperHome() {

    const t = useTranslations('About.Project');
    const th = useTranslations('Hero.descriptions');
    const animationLink = `relative pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full`
    const [activeIndex, setActiveIndex] = useState(0);
    const isLargeScreen = useBreakpointMatch(1000, 'min');
    const isSmallScreen = useBreakpointMatch(500, 'min');
    const middleOffset = isLargeScreen ? 1 : 0;

    const projectsToShow = projects.slice(0, 6);
    const numProjects = projectsToShow.length;
    const middleProjectIndex = (activeIndex + middleOffset) % numProjects;
    const activeProject = projectsToShow[middleProjectIndex];

    const styleButton = `z-10 w-fit cursor-pointer p-3 uppercase rounded-xl border-2 border-primary bg-reverse transition-all ease-in-out duration-500 hover:shadow-[0_4px_0_0_currentColor] shadow-[0_8px_0_0_currentColor] hover:translate-y-2 group select-none`

    
    

    return (
        <div className="relative">
            <div className="relative grid grid-cols-12 items-center">
                <div className={`galeria-prev-button ${styleButton} ${isSmallScreen ? "" : "col-start-5 justify-self-end"}`}>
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
                <div className={`${isSmallScreen ? "col-span-10" : "col-span-12 order-2 mt-8"}`}>
                    <Swiper
                        modules={[Navigation]}
                        loop={true}
                        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                        navigation={{
                            nextEl: '.galeria-next-button',
                            prevEl: '.galeria-prev-button',
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                                spaceBetween: 15,
                            },
                            500: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1000: {
                                slidesPerView: 3,
                                spaceBetween: 0,
                                centeredSlides: false,
                            },
                        }}
                    >
                        {projectsToShow.map((project, index) => {
                            const middleSlideIndex = (activeIndex + middleOffset) % numProjects;
                            return (
                                <SwiperSlide key={project.id}>
                                    <div className="group overflow-hidden rounded-lg transition-transform duration-500 ease-in-out">
                                        <div className='rounded-xl overflow-hidden'>
                                            <Image
                                                width={435}
                                                height={385}
                                                src={project.image}
                                                alt={project.title}
                                                className={`w-full h-auto object-contain ${index === middleSlideIndex 
                                                    ? 'scale-110' : 'scale-90 rounded-lg opacity-80'}`}
                                            />
                                        </div>
                                    </div>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>
                <div className={`galeria-next-button order-1 ${styleButton} ${isSmallScreen ? "" : "col-start-8"} ms-auto`}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 16C2 18.7689 2.82109 21.4757 4.35943 23.778C5.89777 26.0803 8.08427 27.8747 10.6424 28.9343C13.2006 29.9939 16.0155 30.2712 18.7313 29.731C21.447 29.1908 23.9416 27.8574 25.8995 25.8995C27.8574 23.9416 29.1908 21.447 29.731 18.7313C30.2712 16.0155 29.9939 13.2006 28.9343 10.6424C27.8747 8.08427 26.0803 5.89777 23.778 4.35943C21.4757 2.82109 18.7689 2 16 2C12.287 2 8.72601 3.475 6.1005 6.1005C3.475 8.72601 2 12.287 2 16ZM8 15H20.15L14.57 9.393L16 8L24 16L16 24L14.57 22.573L20.15 17H8V15Z"
                            fill="currentColor"></path>
                    </svg>
                </div>
            </div>

            <div className="text-center -mt-2 relative z-40 lg:max-w-2/3 mx-auto">
                {activeProject && (
                    <>
                        <h2 className="text-4xl lg:text-7xl font-bold uppercase tracking-widest -mt-4">
                            {activeProject.title}
                        </h2>
                        <div className='my-4 flex justify-center gap-8'>
                            <Link 
                                href={activeProject.demo} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className={`flex items-center gap-2 cursor-pointer ${animationLink}`}>
                                <Current />
                                <p>{t('nameDemo')}</p>
                            </Link>
                            <Link 
                                href={activeProject.repository} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className={`flex items-center gap-2 cursor-pointer ${animationLink}`}>
                                <GithubSolid />
                                <p>{t('nameRepository')}</p>
                            </Link>
                        </div>
                        <p className="mx-auto text-lg text-primary/80 tracking-widest mb-8 lg:mb-12 min-h-[112px] sm:min-h-[56px] line-clamp-4">
                            {th(activeProject.key)}
                        </p>
                    </>
                )}
                <Link 
                    href="/project" 
                    rel="noopener noreferrer" 
                    className="bg-primary text-reverse font-semibold uppercase rounded-xl transitiol-all duration-300 ease-in-out px-8 py-4 inline-block border-2 border-roxo hover:shadow-[0_4px_0_0_#918cff] shadow-[0_8px_0_0_#918cff] hover:translate-y-2">
                    {t('viewProject')}
                </Link>
            </div>
        </div>
    );
}