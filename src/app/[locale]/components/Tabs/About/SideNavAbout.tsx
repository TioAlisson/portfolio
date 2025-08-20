import Image from "next/image";
import IconList from "../../IconList";
import ImageTeste from "../../../../../../public/Teste.jpg"
import InfoSide from "./InfoSide";

export default function SideNavAbout() {

    const infoItems = [
        {
            icon: ImageTeste,
            label: "Phone",
            value: "+49 9 9961-6212",
        },
        {
            icon: ImageTeste,
            label: "Email",
            value: "alisson.contact.dev@gmail.com",
        },
        {
            icon: ImageTeste,
            label: "Location",
            value: "SC - Lages",
        }
    ];

    return (
        <aside className="px-4 lg:px-8">
            <Image src={ImageTeste} alt="Image Teste" width={200} className="rounded-md mx-auto -mt-25" />
            <div className="text-center text-reverse">
                <h2 className="text-3xl font-bold mt-5 mb-2">Alisson Assis</h2>
                <h3>Frontend Developer</h3>
            </div>
            <IconList boolean={true} />
            <InfoSide infoItems={infoItems} />
        </aside>
    );
}