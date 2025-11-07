"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { GraduationCap, Award, BookOpen } from "lucide-react"

const education = [
  {
    icon: GraduationCap,
    degree: "Diploma in Computer Programming",
    institution: "Sheridan College, Trafalgar Oakville",
    period: "2023 - 2025",
    details: "Completed a comprehensive two-year program covering full-stack software development, database design, and modern web technologies. Acquired hands-on experience with languages such as Python, JavaScript, and TypeScript, and frameworks including React, Next.js, and Node.js. Developed multiple real-world projects emphasizing DevOps, UI/UX principles, and cloud integration using Supabase and AWS.",
    achievements: [
      "Built and deployed full-stack applications using modern frameworks",
      "Implemented RESTful APIs and optimized PostgreSQL databases",
      "Collaborated on agile projects integrating CI/CD pipelines",
      "Graduated with Honours",
    ],
    
  },
]

const certifications = [
  {
    icon: Award,
    name: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
    date: "2024",
  },
  {
    icon: Award,
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "2024",
  },
  {
    icon: BookOpen,
    name: "Google Cloud Fundamentals: Core Infrastructure",
    issuer: "Google Cloud / Coursera",
    date: "2023",
  },
]


export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="education" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto space-y-16"
        >
          {/* Section Title */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Education & Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>

          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-foreground">Education</h3>
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Card className="glow-card p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-border">
                        <edu.icon className="w-8 h-8 text-primary-foreground" />
                      </div>
                    </div>
                    <div className="space-y-3 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <h4 className="text-xl font-bold text-foreground">{edu.degree}</h4>
                        <span className="text-sm text-muted-foreground">{edu.period}</span>
                      </div>
                      <p className="text-primary font-medium">{edu.institution}</p>
                      <p className="text-muted-foreground">{edu.details}</p>
                      <ul className="space-y-1 pt-2">
                        {edu.achievements.map((achievement, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start">
                            <span className="text-secondary mr-2">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-foreground">Certifications</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                >
                  <Card className="glow-card p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 h-full">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
                        <cert.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-2">{cert.name}</h4>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                        <p className="text-xs text-muted-foreground mt-1">{cert.date}</p>
                      </div>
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
