"use client";

import { motion } from "framer-motion";
import { Cpu, Brain, Network, Lightbulb } from "lucide-react";
import { portfolioData } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";

const expertiseIcons = [
  <Cpu key="cpu" size={32} />,
  <Brain key="brain" size={32} />,
  <Network key="network" size={32} />,
  <Lightbulb key="lightbulb" size={32} />,
];

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="section-heading text-4xl md:text-5xl font-bold text-white">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="profile-3d w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 mx-auto bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-5xl md:text-6xl font-bold shadow-2xl">
              WK
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {about.whoIAm.description.map((para, i) => (
              <p key={i} className="text-gray-300 leading-relaxed text-base md:text-lg">
                {para}
              </p>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl md:text-3xl font-semibold text-center text-white mb-12">
            My Expertise
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {about.expertise.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="card-hover h-full">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary">
                      {expertiseIcons[i]}
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">
                      {item.name}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
