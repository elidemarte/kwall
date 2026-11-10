import { About } from "@/components/About";
import { BookShowcase } from "@/components/BookShowcase";
import { Contact } from "@/components/Contact";
import { EventTimeline } from "@/components/EventTimeline";
import { Hero } from "@/components/Hero";
import { PublicVoiceGrid } from "@/components/PublicVoiceGrid";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BookShowcase />
      <PublicVoiceGrid />
      <EventTimeline />
      <About />
      <Contact />
    </>
  );
}
