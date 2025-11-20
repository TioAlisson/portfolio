import ListIcons from "../../Skills/ListIcons";

interface CardContentProps {
    title: string;
    description: string;
    className?: string;
    icon: string
}

export default function CardContent({ title, description, className, icon }: CardContentProps) {
    return (
        <div className={`rounded-md p-8 text-primary h-full ${className}`}>
            <div className="flex items-center gap-4">
                <ListIcons 
                    icon={icon}
                    className="w-6 h-6"
                />
                <h3 className="text-xl font-semibold">{title}</h3>
            </div>
            <p className="mt-4 line-clamp-3">{description}</p>
        </div>
    );
};