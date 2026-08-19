"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";

function TimelineItem({
  title,
  subtitle,
  period,
  description,
  details,
  icon,
  index,
}: {
  title: string;
  subtitle: string;
  period: string;
  description?: string;
  details?: string;
  icon: React.ReactNode;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-12 pb-12 last:pb-0"
    >
      <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white z-10">
        {icon}
      </div>
      <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 to-transparent" />
      <Card className="card-hover">
        <CardContent className="p-6">
          <span className="text-xs text-primary font-semibold tracking-wide uppercase">
            {period}
          </span>
          <h3 className="text-xl font-bold text-white mt-1">{title}</h3>
          <p className="text-secondary font-medium text-sm mt-0.5">
            {subtitle}
          </p>
          {description && (
            <p className="text-gray-400 mt-3 leading-relaxed">{description}</p>
          )}
          {details && (
            <p className="text-gray-400 mt-2 text-sm">{details}</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function ExperienceSection() {
  const { experience, education } = portfolioData;

  return (
    <section id="experience" className="py-24 bg-dark">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="section-heading text-4xl md:text-5xl font-bold text-white">
            Experience & Education
          </h2>
        </motion.div>

        <div className="mb-16">
          {experience.map((exp, i) => (
            <TimelineItem
              key={i}
              title={exp.role}
              subtitle={exp.company || exp.organization || ""}
              period={exp.period}
              description={exp.description}
              icon={<Briefcase size={18} />}
              index={i}
            />
          ))}
        </div>

        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-semibold text-white mb-10 flex items-center gap-3"
          >
            <GraduationCap size={28} className="text-primary" />
            Education
          </motion.h3>
          {education.map((edu, i) => (
            <TimelineItem
              key={i}
              title={edu.degree}
              subtitle={edu.institution}
              period={edu.period}
              details={edu.details}
              icon={<GraduationCap size={18} />}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
