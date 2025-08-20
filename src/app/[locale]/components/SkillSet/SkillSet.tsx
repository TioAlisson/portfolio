'use client'

import GithubSolid from "../icons/GithubSolid";
import ItemSkill from "./ItemSkill";

export default function SkillSet() {

    const skills = [
        { name: 'Figma', icon: '/figma.svg' },
        { name: 'HTML', icon: '/html.svg' },
        { name: 'CSS', icon: '/css.svg' },
        { name: 'JavaScript', icon: '/js.svg' },
        { name: 'TypeScript', icon: '/ts.svg' },
        { name: 'React', icon: '/react.svg' },
        { name: 'Next.js', icon: '/next.svg' },
        { name: 'Tailwind CSS', icon: '/tailwind.svg' },
        { name: 'Bootstrap', icon: '/bootstrap.svg' },
        { name: 'WordPress', icon: '/wordpress.svg' },
        { name: 'GitHub', icon: <GithubSolid width={45} height={45} /> }
    ];

    return (
        <div className="container mx-auto pb-20 lg:pb-32">
            <div className="text-center text-primary max-w-[720px] mx-auto">
                <h1 className="text-5xl font-semibold">My Skills</h1>
                <p className="mt-5 mb-8">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id corporis non aliquid similique natus earum tempora minus consequatur eligendi.</p>
            </div>
            <div className="max-w-[720px] mx-auto flex flex-wrap justify-center gap-6">
                {skills.map((skill, index) => (
                    <ItemSkill key={index} image={skill.icon} alt={skill.name} name={skill.name} />
                ))}
            </div>
        </div>
    );
}