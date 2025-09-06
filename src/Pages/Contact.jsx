import { Helmet } from "react-helmet-async";
import ContactForm from "../components/ContactForm/ContactForm";

export default function Contact() {
  return (
    <div>
      <Helmet>
        <title>Homeverse - Contact</title>
      </Helmet>
      <ContactForm />
    </div>
  );
}
