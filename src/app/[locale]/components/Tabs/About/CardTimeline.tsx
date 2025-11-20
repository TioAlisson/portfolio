'use client'

interface CardTimelineProps {
    icon: string
    year: string
    paragraph: string
}

import ListIcons from "../../Skills/ListIcons";

export default function CardTimeline({ icon, year, paragraph }: CardTimelineProps) {
   
    const border = ` border-4 rounded-sm p-3 text-center border-transparent cursor-pointer
    [animation:rotate_2.5s_linear_infinite]
    [background:linear-gradient(var(--bg-color),var(--bg-color))_padding-box,linear-gradient(var(--angle),var(--color-start),var(--color-end))_border-box] 
    group-hover:scale-105`

    return (
        <div>
            <div className="flex flex-1 justify-start items-center">
                <div className={border}>
                    <ListIcons icon={icon} className={`text-primary`} />
                </div>
                <div className="w-full h-[1px] bg-reverse"></div>
                <svg width="8" height="8" viewBox="0 0 7 7" className="bg-reverse" fill="none" xmlns="http://www.w3.org/2000/svg"></svg>
            </div>
            <h1 className="mb-7 mt-5 lg:mt-8 text-sencodary-500 text-4xl font-semibold">{year}</h1>
            <div className="pe-10">
                <p className="text-muted-foreground">{paragraph}</p>
            </div>
        </div>
    );
}