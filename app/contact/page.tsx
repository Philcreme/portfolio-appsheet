import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free discovery call or send a message to discuss your automation project.",
};

export default function ContactPage() {
  return <ContactClient />;
}
