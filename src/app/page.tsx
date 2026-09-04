import { Metadata } from "next";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  title: "M2 Creative & Consulting | Strategy, Research & Project Development",
  description: "Strategy, Research & Project Development for a Changing Somaliland",
};

export default function HomePage() {
  return <HomeContent />;
}
