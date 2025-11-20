interface EmailTemplateProps {
  nome: string;
  email: string;
  telefone: string;
  mensagem: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({ nome, email, telefone, mensagem }) => (
  <div>
    <h1>Nova Mensagem do Portfólio!</h1>
    <p>
      Você recebeu um novo contato de <strong>{nome}</strong>.
    </p>
    <hr />
    <h2>Detalhes do Contato:</h2>
    <ul>
      <li>
        <strong>Email:</strong> {email}
      </li>
      <li>
        <strong>Telefone:</strong> {telefone}
      </li>
    </ul>
    <hr />
    <h2>Mensagem:</h2>
    <p>{mensagem}</p>
  </div>
);