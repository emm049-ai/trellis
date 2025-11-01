import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import ProgramModel from "@/components/ProgramModel";
import Team from "@/components/Team";
import Impact from "@/components/Impact";
import Donate from "@/components/Donate";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Mission />
      <ProgramModel />
      <Team />
      <Impact />
      <Donate />
      <Footer />
    </main>
  );
}
