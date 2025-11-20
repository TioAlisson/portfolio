import Image from "next/image";
import IconList from "../../IconList";
import ImageTeste from "../../../../../../public/alisson.png"
import InfoSide from "./InfoSide";
import { useTranslations } from 'next-intl';
import Phone from "../../icons/Phone";
import EMail from "../../icons/Email";
import Location from "../../icons/Location";

export default function SideNavAbout() {

    const t = useTranslations('Hero');
    const infoItems = [
        { icon: Phone, label: "Phone", value: "+49 9 9961-6212", },
        { icon: EMail, label: "Email", value: "alisson.contact.dev@gmail.com", },
        { icon: Location, label: "Location", value: "SC - Lages", }
    ];

    return (
        <aside className="px-4 lg:px-8">
            <Image src={ImageTeste} alt="Image Teste" width={200} className="rounded-md mx-auto -mt-25" />
            <div className="text-center text-reverse">
                <h2 className="text-3xl font-bold mt-5 mb-2">Alisson Assis</h2>
                <h3>{t('title')}</h3>
            </div>
            <IconList boolean={true} className="justify-center" />
            <InfoSide infoItems={infoItems} />
        </aside>
    );
}