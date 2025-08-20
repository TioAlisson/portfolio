import Image from "next/image";

interface InfoFaqProps {
    title: string;
    message?: { [key: string]: string | undefined };
    index: number;
    openIndex: number | null;
    setOpenIndex: (index: number | null) => void;
}

import Teste from "../../../../../../public/Teste.jpg";

export default function InfoFaq({ title, message = {}, index, openIndex, setOpenIndex }: InfoFaqProps) {

    return (
        <div className="border-t last:border-b border-zinc-300">
            <div className="flex items-center gap-6 cursor-pointer" onClick={() => setOpenIndex(index)}>
                <Image
                    src={Teste}
                    className={`duration-700 ease-in-out w-6 h-6 ${openIndex === index ? 'rotate-[135deg]' : ''}`}
                    alt="Icon Faq"
                />
                <p className="text-lg font-bold flex py-6 items-center">{title}</p>
            </div>
            <div className={`overflow-hidden transition-all duration-500 lg:duration-700 ease-in-out px-4  ${openIndex === index ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className={`transition-all duration-700 ease-in-out ${openIndex === index ? 'max-h-screen' : 'max-h-0'}`}>
                    {Object.entries(message).map(([key, message]) => (
                        <p key={key} className="py-2 last:pb-8">{message}</p>
                    ))}
                </div>
            </div>
        </div>
    );
}
