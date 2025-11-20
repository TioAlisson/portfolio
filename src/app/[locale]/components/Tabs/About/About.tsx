'use client'

import { useState } from "react";
import ContentTabOne from "../ContentTabs/ContentTabOne";
import ContentTabTwo from "../ContentTabs/ContentTabTwo";
import ContentTabThree from "../ContentTabs/ContentTabThree";
import ContentTabFour from "../ContentTabs/ContentTabOneFour";
import NavAbout from "./NavAbout";
import SideNavAbout from "./SideNavAbout";
import useBreakpointMatch from "@/app/[locale]/hooks/useScreen";

export default function About() {
    const [activeTab, setActiveTab] = useState(0);
    const tabComponents = [
        <ContentTabOne key={0} />,
        <ContentTabTwo key={1} />,
        <ContentTabThree key={2} />,
        <ContentTabFour key={3} />
    ];
    const isDesktop = useBreakpointMatch(1024, "min");

    return (
        <section id="about">
            <div className="container mx-auto pt-32 pb-20 lg:pt-32 lg:pb-32">
                {isDesktop && (
                    <div className="mb-5 hidden lg:grid">
                        <NavAbout activeTab={activeTab} setActiveTab={setActiveTab} />
                    </div>
                )}
                <div className="grid grid-cols-12 lg:gap-10">
                    <div className="col-span-12 lg:col-span-4 bg-primary rounded-2xl">
                        <SideNavAbout />
                    </div>
                    <div className="col-span-12 lg:col-span-8 mt-10 lg:mt-0 lg:bg-primary rounded-2xl place-content-center">
                        {!isDesktop && (
                            <div className="grid justify-self-center lg:hidden mt-10 mb-5">
                                <NavAbout activeTab={activeTab} setActiveTab={setActiveTab} />
                            </div>
                        )}
                        <div className="text-reverse py-8 lg:py-12 bg-primary rounded-2xl px-4 lg:px-20">
                            {tabComponents[activeTab]}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}