import ContactForm from "./ContactForm";
import ContactText from "./ContactText";

export default function Contact() {
  return (
    <section className="container mx-auto" id="contact">
      <div className="grid grid-cols-12 pb-4 lg:pb-32">
        <div className="col-span-12 lg:col-span-5 order-2 lg:order-1">
          <ContactText />
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7 order-1 lg:order-2">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}