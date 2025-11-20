import Link from "next/link";

interface ContactItem {
  label: string;
  value: string;
  href?: string;
};

interface ContactTextInfoProps {
  contactItems: ContactItem[];
};

export default function ContactTextInfo({ contactItems }: ContactTextInfoProps) {
  return (
    <div>
      {contactItems.map((item, index) => (
        <div key={index} className={index === 1 ? 'my-6' : ''}>
          <h2 className="text-xl font-bold tracking-widest mb-1">{item.label}</h2>
          <h3>
            {item.href ? ( 
              <Link
                href={item.href} 
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-85 transition-opacity"
              >
                {item.value}
              </Link>
            ) : ( 
              <span>{item.value}</span> 
            )}
          </h3>
        </div>
      ))}
    </div>
  );
}