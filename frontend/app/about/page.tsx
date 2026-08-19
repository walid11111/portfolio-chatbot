import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";

export default function AboutPage() {
  return (
    <>
      <div className="pt-20" />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
    </>
  );
}
