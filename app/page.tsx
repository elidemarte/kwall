import { About } from "@/components/About";
import { BookShowcase } from "@/components/BookShowcase";
import { Contact } from "@/components/Contact";
import { EventTimeline } from "@/components/EventTimeline";
import { Hero } from "@/components/Hero";
import { PublicVoice } from "@/components/PublicVoice";
import { Speaking } from "@/components/Speaking";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BookShowcase />
      <PublicVoice />
      <Speaking />
      <EventTimeline />
      <About />
      <Contact />
    </>
  );
}
