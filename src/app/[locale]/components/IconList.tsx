'use client'

import Link from "next/link";
import Github from "./icons/Github";
import Instagram from "./icons/Instragram";
import Linkedin from "./icons/Linkedin";
import Whatsapp from "./icons/Whatsapp";
import React from "react";

interface IconListProps {
  boolean?: boolean;
  className?: string;
}

export default function IconList({ boolean, className }: IconListProps) {

  const icons = [
    { component: <Linkedin />, name: 'Linkedin', url: "https://www.linkedin.com/in/alisson-assis-87423b288/" },
    { component: <Github />, name: 'Github', url: "https://github.com/TioAlisson" },
    { component: <Instagram />, name: 'Instagram', url: "https://www.instagram.com/alissonassis.21/" },
    { component: <Whatsapp />, name: 'Whatsapp', url: "https://wa.me/5549999616212?text=Olá,+vim+pelo+site!" },
  ];

  return (
    <div className={`flex gap-4 ${className}`}>
      {icons.map((item, index) => (
        <Link href={item.url} target="_blank" rel="noopener noreferrer" 
          key={index} 
          aria-label={`Acessar ${item.name} de Alisson Assis`}
          className={`cursor-pointer transition-all ease-in-out duration-300 ${boolean ? "active bg-reverse p-2 mt-4 rounded-md text-primary hover:bg-purple" : "border-b-4 pb-1 border-transparent hover:border-b-4 hover:border-purple"}`}
        >
          {boolean ? ( React.cloneElement(item.component, { width: 28, height: 28 }) ) : ( item.component )}
        </Link>
      ))}
    </div>
  );
}
