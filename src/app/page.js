import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Testimonials from "@/components/Testimonials";
import Stats from "@/components/Stats";
import LeadForm from "@/components/LeadForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <Programs />
      <Testimonials />
      <Stats />
      <LeadForm />
    </main>
  );
}