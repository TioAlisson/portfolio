import { useEffect, useState } from "react";

interface ButtonSkillProps {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

export default function ButtonSkill({ activeIndex, setActiveIndex }: ButtonSkillProps) {
  const [localActive, setLocalActive] = useState(activeIndex);

  useEffect(() => {
    setLocalActive(activeIndex);
  }, [activeIndex]);

  return (
    <div className="flex lg:flex-col items-center justify-between gap-10 sm:gap-36 relative">
      <div className="absolute left-0 top-1/2 h-1 w-full lg:left-1/2 lg:top-0 lg:h-full lg:w-1 bg-primary -translate-y-1/2 lg:-translate-x-1/2 lg:-translate-y-0 -z-10"></div>
      {[1, 2].map((index) => (
        <button
          key={index}
          onClick={() => setActiveIndex(index)}
          aria-label={`Ativar skill ${index}`}
          className={`
              w-10 h-10 rounded-full border-4 z-10 cursor-pointer
              transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] first:me-20 block
              ${localActive === index
              ? 'bg-purple border-primary scale-105 shadow-lg'
              : 'bg-white border-purple/40 hover:scale-105'
            }
            `}
        >
          {localActive === index && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
            </span>
          )}
        </button>
      ))}
    </div>
  );
}