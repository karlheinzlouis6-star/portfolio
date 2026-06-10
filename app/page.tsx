import Hero from "./components/home/Hero";
import Technologies from "./components/home/Technologies";
import Services from "./components/home/Services";
import FeaturedProjects from "./components/home/FeaturedProjects";
import CertificationsPreview from "./components/home/CertificationsPreview";
import Testimonials from "./components/home/Testimonials";
import ContactCTA from "./components/home/ContactCTA";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-x-hidden">

      <Hero />

      <Technologies />

      <Services />

      <FeaturedProjects />

      <CertificationsPreview />

      <Testimonials />

      <ContactCTA />

    </main>
  );
}