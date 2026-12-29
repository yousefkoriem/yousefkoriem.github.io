import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { fetchGitHubRepositories } from "@/lib/github";

export default async function HomePage() {
  const githubRepos = await fetchGitHubRepositories();

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <EducationSection />
        <ServicesSection />
        <ProjectsSection githubRepos={githubRepos} />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
