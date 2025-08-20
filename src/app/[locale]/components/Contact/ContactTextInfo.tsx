type ContactItem = {
  label: string;
  value: string;
};

type ContactTextInfo = {
  contactItems: ContactItem[];
};

export default function ContactTextInfo({ contactItems }: ContactTextInfo) {
  return (
    <div>
      {contactItems.map((item, index) => (
        <div key={index} className={item.label === 'Phone' ? 'my-6' : ''}>
          <h2 className="text-xl font-bold tracking-widest mb-1">{item.label}</h2>
          <h3>{item.value}</h3>
        </div>
      ))}
    </div>
  );
}
