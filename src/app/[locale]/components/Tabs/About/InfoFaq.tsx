import Plus from "../../icons/Plus";

interface InfoFaqProps {
    title: string;
    message?: string
    index: number;
    openIndex: number | null;
    setOpenIndex: (index: number | null) => void;
}


export default function InfoFaq({ title, message, index, openIndex, setOpenIndex }: InfoFaqProps) {

    return (
        <div className="border-t last:border-b border-zinc-300">
            <div className="flex items-center gap-6 cursor-pointer" onClick={() => setOpenIndex(index)}>
                <Plus
                    className={`duration-700 ease-in-out ${openIndex === index ? 'rotate-[135deg]' : ''}`}
                />
                <p className="text-lg font-bold flex py-6 items-center">{title}</p>
            </div>
            <div className={`overflow-hidden transition-all duration-500 lg:duration-700 ease-in-out px-4  ${openIndex === index ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className={`transition-all duration-700 ease-in-out ${openIndex === index ? 'max-h-screen' : 'max-h-0'}`}>
                    <p className="py-2 last:pb-8">{message}</p>
                </div>
            </div>
        </div>
    );
}
