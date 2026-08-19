"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Card className="card-hover">
        <CardContent className="p-5">
          <div className="flex justify-between items-center mb-3">
            <span className="text-white font-medium">{name}</span>
            <span className="text-primary text-sm font-semibold">{level}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 + index * 0.08, ease: "easeOut" }}
              className="skill-bar h-full rounded-full"
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-24 bg-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="section-heading text-4xl md:text-5xl font-bold text-white">
            Skills & Expertise
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
