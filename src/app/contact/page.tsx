import { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact | M2 Creative & Consulting",
  description: "Request a Strategic Audit or discuss a potential project.",
};

export default function ContactPage() {
  return <ContactContent />;
}
