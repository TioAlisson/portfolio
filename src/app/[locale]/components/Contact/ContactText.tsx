import { useTranslations } from "next-intl";
import ContactTextInfo from "./ContactTextInfo";

export default function ContactText() {

    const t = useTranslations('Contact');
    const infoData = t.raw('ContactText');

    return (
        <div className="text-primary/90 text-center py-10">
            <h1 className="text-5xl uppercase font-bold tracking-widest">{t('title')}</h1>
            <p className="text-justify my-10 tracking-wide">{t('introParagraph')}</p>
            <ContactTextInfo contactItems={infoData} />
        </div>
    );
}
