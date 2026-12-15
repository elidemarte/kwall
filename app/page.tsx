import { About } from "@/components/About";
import { BookShowcase } from "@/components/BookShowcase";
import { Contact } from "@/components/Contact";
import { EventTimeline } from "@/components/EventTimeline";
import { Hero } from "@/components/Hero";
import { PublicVoiceGrid } from "@/components/PublicVoiceGrid";
import { Speaking } from "@/components/Speaking";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BookShowcase />
      <PublicVoiceGrid />
      <Speaking />
      <EventTimeline />
      <About />
      <Contact />
    </>
  );
}
