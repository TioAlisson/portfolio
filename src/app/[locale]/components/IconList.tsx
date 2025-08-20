'use client'

import Github from "./icons/Github";
import Instagram from "./icons/Instragram";
import Linkedin from "./icons/Linkedin";
import Whatsapp from "./icons/Whatsapp";
import React from "react";

interface IconListProps {
  boolean?: boolean;
}

export default function IconList({ boolean }: IconListProps) {

  const icons = [
    { component: <Linkedin />, name: 'Linkedin' },
    { component: <Github />, name: 'Github' },
    { component: <Instagram />, name: 'Instagram' },
    { component: <Whatsapp />, name: 'Whatsapp' },
  ];

  return (
    <div className="flex justify-center gap-4 ">
      {icons.map((icon, index) => (
        <div 
          key={index} 
          className={`cursor-pointer ${boolean ? "active bg-reverse p-2 mt-4 rounded-md text-primary" : ""}`}
        >
          {boolean ? ( React.cloneElement(icon.component, { width: 28, height: 28 }) ) : ( icon.component )}
        </div>
      ))}
    </div>
  );
}
