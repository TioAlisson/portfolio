'use client'

import Image from "next/image";

interface ItemSkillProps {
    image: React.ReactNode;
    alt: string;
    name: string;
}

export default function ItemSkill({ image, alt, name }: ItemSkillProps) {

    const border = `px-5 py-5 border-4 text-primary text-center rounded-2xl border-transparent cursor-pointer
    [animation:rotate_2.5s_linear_infinite]
    [background:linear-gradient(var(--item-bg-color),var(--item-bg-color))_padding-box,linear-gradient(var(--angle),var(--color-start),var(--color-end))_border-box] 
    group-hover:scale-105`

    return (
        <div className="text-center group flex flex-col items-center">
            <div
                className={border}
            >
                <div>
                    {typeof image === 'string' ? (
                        <Image src={image} alt={`${alt} icon`} width={45} height={45} />
                    ) : (
                        image
                    )}
                </div>
            </div>
            <p className="text-primary h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out mt-1">
                {name}
            </p>
        </div>
    );
}