import { useTranslations } from "next-intl";

interface FormField {
    placeholder: string;
    type: 'text' | 'email' | 'tel' | 'textarea';
    name: string;
}

export default function ContactFormInfo() {
    const t = useTranslations('Contact');
    const formFields = t.raw('ContactForm') as FormField[];

    return (
        <div className="flex flex-col px-6 lg:px-12 my-8 space-y-8">
            {formFields.map((field, index) =>
                field.type === 'textarea' ? (
                    <textarea
                        key={index}
                        placeholder={field.placeholder}
                        name={field.name}
                        className="outline-none border-b-2 pb-2"
                        required
                    />
                ) : (
                    <input
                        key={index}
                        type={field.type}
                        placeholder={field.placeholder}
                        name={field.name}
                        className="outline-none border-b-2 pb-2"
                        required
                    />
                )
            )}
        </div>
    );
}