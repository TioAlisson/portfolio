import Image from "next/image";
import ImageTeste from "../../../../../../public/Teste.jpg";

interface CardContentProps {
    title: string;
    description: string;
    className?: string;
}

export default function CardContent({ title, description, className }: CardContentProps) {
    return (
        <div className={`rounded-md p-8 text-primary h-full ${className}`}>
            <div className="flex items-center gap-4">
                <Image src={ImageTeste} alt="Icon" width={40} className="rounded-3xl" />
                <h3 className="text-xl font-semibold">{title}</h3>
            </div>
            <p className="mt-4 min-h-[72px] line-clamp-4">{description}</p>
        </div>
    );
};