'use client'

import { useTranslations } from "next-intl";
import ContactFormInfo from "./ContactFormInfo";
import { useState, FormEvent } from "react";

import toast from "react-hot-toast";
import { sendEmail } from "@/app/lib/resend";


type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {

    const th = useTranslations('Hero');
    const t = useTranslations('Contact');
    const [status, setStatus] = useState<FormStatus>('idle');

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('loading');

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            await sendEmail(formData);
            setStatus('success');
            toast.success('✅ E-mail enviado com sucesso!');
            form.reset();
        } catch (error) {
            console.error(error);
            setStatus('error');
            toast.error('❌ Ops! Houve um erro ao enviar.');
        } finally {
            setStatus('idle');
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="text-reverse/90 text-center bg-primary h-full py-10 rounded-2xl shadow-2xl drop-shadow-2xl"
        >
            <h1 className="text-4xl lg:text-5xl uppercase font-bold tracking-widest">{t('titleForm')}</h1>

            <ContactFormInfo />

            <div className="rounded-md transition-all ease-in-out w-fit m-auto">
                <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="cursor-pointer uppercase font-bold rounded-2xl text-primary bg-reverse px-8 py-3 text-lg border-2 border-[#918cff] shadow-[0_8px_0_0_#918cff] transition-all ease-in-out duration-500 hover:shadow-[0_4px_0_0_#918cff] hover:translate-y-2 flex items-center gap-3"
                >
                    {status === 'loading' ? 'Enviando...' : `${th('btnSend')}`}
                </button>
            </div>
        </form>
    );
}