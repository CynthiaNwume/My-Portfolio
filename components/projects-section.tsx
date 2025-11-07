"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

// Portfolio projects with measurable impact and tech stack
const projects = [
  {
    name: "InsightBoard",
    description: "Comprehensive analytics dashboard for tracking engagement, conversions, and traffic sources across projects",
    impact: "Enabled users to make data-driven decisions, increasing retention rates by 40%",
    stack: ["Next.js", "TypeScript", "Supabase", "Chart.js", "React Query"],
    metrics: ["Real-time Insights", "Multi-Project Integration"],
    liveUrl: "https://analytics-dashboard-rose-omega.vercel.app",
    githubUrl: "https://github.com/CynthiaNwume/Analytics-Dashboard",
  },
  {
    name: "Scalable URL Shortener",
    description: "Custom URL shortener with branded links, click tracking, and QR code generation",
    impact: "Simplified link management for creators and marketers, improving campaign tracking efficiency by 75%",
    stack: ["Next.js", "Python", "TypeScript", "MongoDB", "Prisma", "Tailwind CSS"],
    metrics: ["1,000+ Shortened Links", "75% Faster Campaign Setup", "99.9% Uptime"],
    liveUrl: "https://url-shortener-frontend-bice-six.vercel.app",
    githubUrl: "https://github.com/CynthiaNwume/url-shortener",
  },
  {
    name: "PantryPal",
    description: "Smart pantry management app with recipe suggestions based on available ingredients",
    impact: "Helps users reduce food waste by turning forgotten ingredients into creative meals.",
    stack: ["React Native", "Python", "PostgreSQL", "OpenAI"],
    metrics: ["AI-Powered Recipes", "Pantry Sync", "Food Waste Reduction"],
    liveUrl: "#",
    githubUrl: "https://github.com/CynthiaNwume/pantry-pal",
  },
  {
    name: "VibeCast",
    description:
      "Vaporwave-styled React Native weather app built with Expo. Fetches live forecasts (OpenWeather with Open-Meteo fallbacks), displays hourly and 7-day outlooks, wind compass, outfit hints, storm flash/rumble effects, golden hour countdown, sharable weather cards, pins, and offline cache.",
    impact:
      "Created a visually immersive, playful weather experience that blends utility with mood-driven design — boosting daily engagement and shareability among users.",
    stack: ["React Native", "Expo", "TypeScript", "OpenWeather API", "Open-Meteo API"],
    metrics: ["Neon Vaporwave UI", "Offline Access", "Golden Hour Countdown", "Sharable Forecast Cards"],
    githubUrl: "https://github.com/CynthiaNwume/vibe-cast",
  },
]


export function ProjectsSection() {
  const ref = useRef(null)
  // Trigger animations when the projects section scrolls into view
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" ref={ref} className="py-32 relative bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto space-y-16"
        >
          {/* Section title with gradient underline */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>

          {/* Project cards with staggered entrance animation */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              >
                <Card className="glow-card group h-full p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300">
                  <div className="space-y-6">
                    {/* Project title */}
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>

                    {/* Project description */}
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                    {/* Quantifiable impact statement */}
                    <p className="text-sm font-semibold text-primary">{project.impact}</p>

                    {/* Key metrics badges */}
                    <div className="flex flex-wrap gap-2">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="px-3 py-1 text-xs font-bold bg-secondary/20 text-secondary rounded-full border border-secondary/30"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>

                    {/* Technology stack tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links to live demo and source code */}
                    <div className="flex gap-4 pt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-primary/50 hover:bg-primary/10 bg-transparent"
                        asChild
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Live
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-secondary/50 hover:bg-secondary/10 bg-transparent"
                        asChild
                      >
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </a>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
