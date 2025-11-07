"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import Image from "next/image"

// My technical skills organized by category
const skills = [
  // Frontend
  { name: "React", category: "Frontend" },
  { name: "Next.js 14 (App Router)", category: "Frontend" },
  { name: "React Native", category: "Frontend" },
  { name: "Vite", category: "Frontend" },

  // Languages
  { name: "TypeScript", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "JavaScript (ES2024+)", category: "Language" },

  // Backend / APIs
  { name: "Supabase", category: "Backend" },
  { name: "Prisma ORM", category: "Backend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "REST / GraphQL APIs", category: "Backend" },

  // Database
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },

  // Infrastructure / DevOps
  { name: "Docker", category: "Infrastructure" },
  { name: "GitHub Actions", category: "Infrastructure" },
  { name: "AWS (Lambda, S3)", category: "Infrastructure" },
  { name: "CI/CD", category: "Infrastructure" },

  // AI / APIs / Analytics
  { name: "OpenAI API", category: "AI & APIs" },
  { name: "Recharts", category: "Analytics" },
  { name: "Chart.js", category: "Analytics" },

]


export function AboutSection() {
  const ref = useRef(null)
  // Trigger animations when section comes into view
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto space-y-16"
        >
          {/* Section header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-8 items-center"
          >
            {/* Profile photo with gradient glow effect */}
            <div className="flex justify-center md:col-span-1">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-lg opacity-50" />
                <div className="relative rounded-2xl overflow-hidden border border-primary/30 w-48 h-48">
                  <Image src="/images/profile.png" alt="Ekene Cynthia Nwume" fill className="object-cover grayscale" />
                </div>
              </div>
            </div>

            {/* Personal bio and background */}
            <div className="md:col-span-2">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Toronto-based creative technologist passionate about building elegant, data-driven web applications with
                Next.js, TypeScript, and Python. I combine technical expertise with design thinking to create seamless
                digital experiences that solve real-world problems.
              </p>
            </div>
          </motion.div>

          {/* Skills grid with staggered animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
              >
                <Card className="glow-card p-6 text-center hover:scale-105 transition-transform duration-300 bg-card/50 backdrop-blur-sm border-primary/20">
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground">{skill.name}</p>
                    <p className="text-xs text-muted-foreground">{skill.category}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
