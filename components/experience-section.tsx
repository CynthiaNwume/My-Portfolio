"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { Code, GraduationCap } from "lucide-react"

const experiences = [
  {
    icon: GraduationCap,
    title: "Computer Programming",
    organization: "Sheridan College",
    period: "2023 - 2025",
    description: "Completed diploma program with focus on full-stack development and software engineering principles",
  },
  {
    icon: Code,
    title: "Freelance Developer",
    organization: "Self-Employed",
    period: "2022 - Present",
    description: "Building custom web applications for startups and small businesses",
    achievements: [
      "Delivered  projects with 100% client satisfaction",
      "Built solutions serving end users",
    ],
  },
  {
    icon: Code,
    title: "Open Source Contributor",
    organization: "Various Projects",
    period: "2021 - Present",
    description: "Contributing to React, Next.js, and TypeScript ecosystem projects",
    achievements: [
      "Active in developer communities with 2K+ followers",
    ],
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-16"
        >
          {/* Section Title */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary opacity-30" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                  className="relative pl-20"
                >
                  {/* Icon */}
                  <div className="absolute left-0 top-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-border">
                    <exp.icon className="w-8 h-8 text-primary-foreground" />
                  </div>

                  {/* Content */}
                  <Card className="glow-card p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300">
                    <div className="space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                        <span className="text-sm text-muted-foreground">{exp.period}</span>
                      </div>
                      <p className="text-primary font-medium">{exp.organization}</p>
                      <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                      {exp.achievements && (
                        <ul className="space-y-2 pt-2">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-start">
                              <span className="text-secondary mr-2">•</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
