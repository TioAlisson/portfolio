'use client'

import { useState } from 'react';
import InfoFaq from './InfoFaq';

const faq = [
    {
        title: "Como posso entrar em contato com o suporte?",
        message: {
            one: "Você pode entrar em contato conosco através do e-mail suporte@exemplo.com ou pelo nosso chat ao vivo no site.",
        },
    },
    {
        title: "Quais formas de pagamento vocês aceitam?",
        message: {
            one: "Aceitamos cartões de crédito, débito, Pix e boletos bancários.",
        },
    },
    {
        title: "Posso cancelar minha assinatura a qualquer momento?",
        message: {
            one: "Sim, você pode cancelar sua assinatura a qualquer momento diretamente pelo painel da sua conta.",
        },
    },
    {
        title: "Quanto tempo leva para receber meu pedido?",
        message: {
            one: "O prazo de entrega depende da sua localização, mas geralmente leva de 3 a 7 dias úteis.",
        },
    },
];



export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleToggle = (index: number | null) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className='pt-4'>
            {faq.map((faq, index) => (
                <InfoFaq
                    key={index}
                    title={faq.title}
                    index={index}
                    openIndex={openIndex}
                    setOpenIndex={handleToggle}
                    message={faq.message}
                />
            ))}
        </div>
    );
}
