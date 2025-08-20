import { useTranslations } from "next-intl";
import ContactFormInfo from "./ContactFormInfo";
import Link from "next/link";
import GithubSolid from "../icons/GithubSolid";

export default function ContactForm() {

    const t = useTranslations('Contact');

    return (
        <div className="text-reverse/90 text-center bg-primary h-full py-10 rounded-2xl shadow-2xl drop-shadow-2xl">
            <h1 className="text-5xl uppercase font-bold tracking-widest">{t('titleForm')}</h1>
            <ContactFormInfo />
            <div className="rounded-md transition-all ease-in-out w-fit m-auto">
                <Link href="#" className="uppercase font-bold rounded-2xl text-primary bg-reverse px-8 py-5 text-lg border-2 border-[#918cff] shadow-[0_8px_0_0_#918cff] transition-all ease-in-out duration-500 hover:shadow-[0_4px_0_0_#918cff] hover:translate-y-2 flex items-center gap-3">Get in Touch  <GithubSolid /> </Link>
            </div>
        </div>
    );
}
