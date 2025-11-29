import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { Services } from "@/components/services";
import { Achievements } from "@/components/achievements";
import { Mission } from "@/components/mission";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans antialiased">
      <Hero />
      <Problem />
      <Services />
      <Achievements />
      <Mission />
      <ContactForm />
      <Footer />
    </main>
  );
}
