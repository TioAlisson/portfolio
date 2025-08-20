'use client'
import { useEffect, useState } from 'react';
import GithubSolid from "../icons/GithubSolid";
import ButtonSkill from "./ButtonSkill";
import CardSkill from "./CardSkill";

export default function Skills() {

  const [activeTab, setActiveTab] = useState<number>(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const skillsData = {
    soft: [
      { icon: <GithubSolid width={32} height={32} />, title: "Git Version Control", description: "Git é um sistema de controle de versões distribuído, que permite o gerenciamento de código e facilita o trabalho colaborativo entre desenvolvedores." },
      { icon: <GithubSolid width={32} height={32} />, title: "Frontend", description: "O Frontend é a parte do desenvolvimento web que lida com o design e a interação do usuário com a aplicação. Ele envolve tecnologias como HTML, CSS e JavaScript." },
      { icon: <GithubSolid width={32} height={32} />, title: "Banco de Dados", description: "O Banco de Dados é um sistema que armazena, organiza e facilita o acesso a dados de maneira eficiente. Pode ser relacional (SQL) ou não-relacional (NoSQL)." },
      { icon: <GithubSolid width={32} height={32} />, title: "Design UX/UI", description: "O Design envolve a criação visual e a experiência do usuário, focando em tornar a interação com o software intuitiva e agradável. Ferramentas como Figma e Adobe XD são comumente usadas." },
      { icon: <GithubSolid width={32} height={32} />, title: "Backend", description: "O Backend é a parte do desenvolvimento que lida com a lógica do servidor, banco de dados e autenticação de usuários. Ele se comunica com o frontend para fornecer dados dinâmicos." },
      { icon: <GithubSolid width={32} height={32} />, title: "DevOps", description: "DevOps é uma abordagem que integra equipes de desenvolvimento e operações para melhorar a colaboração e automatizar processos de entrega contínua." }
    ],
    hard: [
      { icon: <GithubSolid width={32} height={32} />, title: "JavaScript", description: "JavaScript é uma linguagem de programação amplamente utilizada no desenvolvimento web, permitindo criar interatividade no front-end e também pode ser usado no back-end com Node.js." },
      { icon: <GithubSolid width={32} height={32} />, title: "Python", description: "Python é uma linguagem de programação versátil e fácil de aprender, comumente usada para automação, análise de dados, machine learning, desenvolvimento web e mais." },
      { icon: <GithubSolid width={32} height={32} />, title: "SQL", description: "SQL (Structured Query Language) é uma linguagem de consulta utilizada para gerenciar e manipular bancos de dados relacionais, como MySQL, PostgreSQL e Oracle." },
      { icon: <GithubSolid width={32} height={32} />, title: "NoSQL", description: "NoSQL refere-se a bancos de dados não-relacionais, como MongoDB e Firebase, que são usados para armazenar dados não estruturados e escaláveis." },
      { icon: <GithubSolid width={32} height={32} />, title: "Node.js", description: "Node.js é um ambiente de execução para JavaScript no servidor, permitindo que desenvolvedores utilizem a mesma linguagem no front-end e back-end." },
      { icon: <GithubSolid width={32} height={32} />, title: "AWS (Amazon Web Services)", description: "AWS é uma plataforma de serviços de computação em nuvem que oferece infraestrutura, armazenamento e ferramentas para construir e gerenciar aplicativos de alta escalabilidade." }
    ]
  };

  const displayedSkills = isMobile
    ? skillsData[activeTab === 1 ? 'soft' : 'hard'].slice(0, 4)
    : skillsData[activeTab === 1 ? 'soft' : 'hard'];

  return (
    <section className="container mx-auto">
      <h1 className="text-5xl text-primary font-semibold uppercase">Skill-Set</h1>
      <span className="w-28 h-2 bg-purple inline-block mb-20 mt-4"></span>

      <div className="grid grid-cols-12">
        <div className="col-span-12 lg:col-span-11">
          <div className='flex justify-between'>
            <h1 className="text-4xl font-semibold text-primary">
              {activeTab === 1 ? 'Soft Skills' : 'Hard Skills'}
            </h1>
            <div className='flex lg:hidden'>
              <ButtonSkill activeIndex={activeTab} setActiveIndex={setActiveTab} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-6">
            {displayedSkills.map((skill, index) => (
              <CardSkill
                key={index}
                icon={skill.icon}
                title={skill.title}
                description={skill.description}
              />
            ))}
          </div>
        </div>
        <div className="lg:col-span-1 place-content-center hidden lg:grid">
          <ButtonSkill activeIndex={activeTab} setActiveIndex={setActiveTab} />
        </div>
      </div>
    </section>
  );
}