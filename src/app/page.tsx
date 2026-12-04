import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/ui/motion";
import { getProfileAssets } from "@/lib/profile-assets";

export default function Home() {
  const profileAssets = getProfileAssets();

  return (
    <MotionProvider>
      <Navbar />
      <main>
        <Hero {...profileAssets} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact cvHref={profileAssets.cvHref} />
      </main>
      <Footer />
    </MotionProvider>
  );
}
