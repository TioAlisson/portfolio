import { useTranslations } from "next-intl";
import ContactTextInfo from "./ContactTextInfo";
import Link from "next/link";

export default function ContactText() {
    const t = useTranslations('Contact');
    const infoData = t.raw('ContactText');

    const email = 'alisson.contact.dev@gmail.com';
    const number = '+5549999616212';

    return (
        <div className="text-primary/90 text-center py-10">
            <h1 className="text-5xl uppercase font-bold tracking-widest">{t('title')}</h1>  
            <h2 className="text-justify my-10 tracking-wide">
                {t.rich('introParagraph', {
                    emailLink: (chunks) => (
                        <Link href={`mailto:${email}`} 
                            rel="noopener noreferrer"
                            className="underline hover:opacity-85 transition-colors font-medium">
                            {chunks}
                        </Link>
                    ),
                    whatsappLink: (chunks) => (
                        <Link 
                            href={`https://wa.me/${number}`} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="underline hover:opacity-85 transition-colors font-medium"
                        >
                            {chunks}
                        </Link>
                    ),
                })}
            </h2>
            <ContactTextInfo contactItems={infoData} />
        </div>
    );
}