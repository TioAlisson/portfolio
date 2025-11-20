'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from '../../../i18n/navigation';
import { useLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import ArrowLanguage from './icons/ArrowLanguage';
import 'flag-icons/css/flag-icons.min.css';

const languages = [
  { code: 'pt', name: 'POR', flag: <span className="fi fi-br"></span> },
  { code: 'en', name: 'ENG', flag: <span className="fi fi-us"></span> },
];

export default function LanguageSelector() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = languages.find(l => l.code === locale) ?? languages[0];

  function handleLanguageChange(
    currentLocale: (typeof routing.locales)[number]
  ) {
    const query = Object.fromEntries(
      new URLSearchParams(window.location.search)
    );

    router.replace({ pathname, query }, { locale: currentLocale, scroll: false });

    setIsOpen(false);
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={dropdownRef}>
      <button
        className="border-2 border-primary/20 flex items-center gap-2 rounded-full px-4 py-2 text-primary cursor-pointer text-xs hover:bg-primary/5 transition-all duration-300"
        onClick={() => setIsOpen(!isOpen)}
      >
        {currentLang.name}
        <span
          className={` ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <ArrowLanguage width={12} height={12} />
        </span>
      </button>
      {isOpen && (
        <div
          className={`absolute mt-1 bg-primary text-reverse rounded-2xl px-4 py-3`}
        >
          <ul>
            {languages.map(lang => (
              <li key={lang.code} className="mb-2 last:mb-0">
                <button
                  className={`text-xs cursor-pointer flex items-center gap-2 py-1 px-2 rounded-md transition-colors ${
                    locale === lang.code
                      ? 'bg-reverse text-primary font-semibold'
                      : 'hover:bg-reverse/10'
                  }`}
                  onClick={() => {
                    handleLanguageChange(
                      lang.code as (typeof routing.locales)[number]
                    );
                  }}
                >
                  {lang.name} {lang.flag}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}