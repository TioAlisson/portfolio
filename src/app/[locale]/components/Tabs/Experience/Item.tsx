'use client'

interface ItemProps {
    name: string;
}

export default function Item({ name }: ItemProps) {

    return (
        <span className={`p-1 text-reverse bg-primary/90 text-sm rounded-2xl px-4 font-semibold cursor-pointer transition-all ease-in-out duration-300 hover:scale-110`}>
            {name}
        </span>
    );
}
