import { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact | M2 Creative & Consulting",
  description: "Start a conversation with M2 Creative & Consulting. Strategy, research, project development, investment readiness and digital transformation inquiries.",
};

export default function ContactPage() {
  return <ContactContent />;
}
