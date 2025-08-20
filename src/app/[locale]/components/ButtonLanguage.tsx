"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "../../../i18n/navigation";
import { useLocale } from "next-intl"; 
import { routing } from "@/i18n/routing";

const languages = [
  { code: "pt", label: "", flag: "🇧🇷" },
  { code: "en", label: "", flag: "🇺🇸" }
];

export default function LanguageSelector() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const [lang, setLang] = useState(() =>
    languages.find((l) => l.code === locale) ?? languages[0]
  );

  useEffect(() => {
    const currentLang = languages.find((l) => l.code === locale);
    if (currentLang) {
      setLang(currentLang);
    }
  }, [locale]);

  function handleSelectOnChange(currentLocale: (typeof routing.locales)[number]) {
    const query = Object.fromEntries(new URLSearchParams(window.location.search));
    router.replace({ pathname, query }, { locale: currentLocale });
  }

  return (
    <div className="absolute top-4 right-4">
      <select
        className="text-primary outline-none"
        value={lang.code}
        onChange={(e) => {
          const selected = languages.find((l) => l.code === e.target.value);
          if (selected) {
            setLang(selected);
            handleSelectOnChange(selected.code as (typeof routing.locales)[number]);
          }
        }}
      >
        {routing.locales.map((currentLocale) => {
          const l = languages.find((l) => l.code === currentLocale);
          return (
            <option key={currentLocale} value={currentLocale}>
              {l?.flag} {l?.label}
            </option>
          );
        })}
      </select>
    </div>
  );
}
