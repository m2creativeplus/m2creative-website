import type { Metadata } from "next";
import StudioContent from "./StudioContent";

export const metadata: Metadata = {
  title: "AI Studio | M2 Creative & Consulting",
  description: "Compose M2 strategy, research and creative workflows, then hand off grounded briefs to Google Stitch or NotebookLM.",
};

export default function StudioPage() {
  return <StudioContent />;
}
