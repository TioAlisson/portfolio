import Link from "next/link";
import IconList from "../IconList";
import { useTranslations } from "next-intl";

export default function Footer() {

    const t = useTranslations('Footer');

    return (
        <footer className={`container mx-auto text-primary`}>
            <div className="flex flex-col md:flex-row items-center md:justify-between">
                <h2 className="md:max-w-[45%] lg:max-w-[26%] text-center md:text-start">{t('phrase')}</h2>
                <h2 className="my-4 md:my-0">{t('experience')} <Link href="/project" rel="noopener noreferrer" className="md:block underline text-roxo font-semibold">{t('experienceColor')}</Link></h2>
                <h2 className="text-end">Lages, Santa Catarina <span className="hidden md:block">{new Date().getFullYear()}</span></h2>
            </div>
            <h1 className="text-5xl my-12 lg:text-[150px] text-center tracking-tighter font-semibold">alisson assis</h1>
            <div className="flex flex-col items-center md:grid grid-cols-12">
                <div className="col-span-12 md:col-span-6">
                    <IconList />
                </div>
                <div className="col-span-12 md:col-span-6">
                    <Link 
                        href="mailto:alisson.contact.dev@gmail.com" 
                        rel="noopener noreferrer"
                        className="underline underline-roxo">alisson.contact.dev@gmail.com</Link>
                </div>
            </div>
            <p className="mt-8 mb-16 text-center md:text-start">&copy; {new Date().getFullYear()} {t('rights')}</p>
        </footer>
    );
}