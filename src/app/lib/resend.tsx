"use server";

import { Resend } from "resend";
import { EmailTemplate } from "@/app/[locale]/components/EmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY!);

export const sendEmail = async (formData: FormData) => {
  const nome = formData.get("nome") as string;
  const email = formData.get("email") as string;
  const telefone = formData.get("telefone") as string;
  const mensagem = formData.get("mensagem") as string;

  try {
    await resend.emails.send({
      to: "alissoalissonnata008n123@gmail.com",
      from: "Alisson <onboarding@resend.dev>",
      subject: `Novo Contato (Portfólio) de: ${nome}`,
      replyTo: email,
      react: (
        <EmailTemplate
          nome={nome}
          email={email}
          telefone={telefone}
          mensagem={mensagem}
        />
      ),
    });
  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);
    throw new Error("Falha ao enviar o e-mail.");
  }
};
