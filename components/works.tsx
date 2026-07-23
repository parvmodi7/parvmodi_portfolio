"use client"

import { ProjectCard } from "@/components/project-card"
import { ArrowRight } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const projects = [
      {
        title: "ALMA SMARTMINDS",
        category: "Ed-Tech Platform",
        year: "2026",
        image: "/images/Alma.png",
        tags: ["React", "TypeScript", "Vite", "Google API", "Tailwind CSS"],
        href: "https://edu-tech-lime.vercel.app/",
    },
    {
        title: "PATHSHALA STUDENT PANEL",
        category: "AI-Powered Student Dashboard",
        year: "2026",
        image: "/images/student-panel.png",
        tags: ["React", "TypeScript", "Tailwind CSS", "AI/ML", "Real-time Analytics"],
        href: "https://student-panel-frontend-2rcl.vercel.app/",
        github: "https://github.com/parvmodi7/student-panel-frontend",
    },
    {
        title: "PATHSHALA TEACHER PANEL",
        category: "AI-Powered Teacher Dashboard",
        year: "2026",
        image: "/images/teacher-panel.png",
        tags: ["React", "TypeScript", "Tailwind CSS", "AI/ML", "Student Management"],
        href: "https://teacher-panel-three.vercel.app/",
        github: "https://github.com/parvmodi7/teacher-panel",
    },
  
    {
        title: "MECHVISTAS",
        category: "Petrol Pump Management System",
        year: "2025",
        image: "/images/mechvi.png",
        tags: ["Node.js", "Express.js", "MongoDB", "EJS", "MVC"],
        href: "https://mechvistas-1.onrender.com/",
    },
    {
        title: "LIBRARY MANAGEMENT SYSTEM",
        category: "Full-Stack MERN App",
        year: "2025",
        image: "/images/lib.png",
        tags: ["React", "Node.js", "MongoDB", "Tailwind CSS", "JWT Auth"],
        href: "https://library-management-8ct6.vercel.app/",
    },
]

export function Works() {
    return (
        <section id="work" className="border-b py-14 sm:py-16 md:py-28">
            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                <ScrollReveal animation="fade-right">
                    <div className="flex items-center justify-between mb-10 sm:mb-14">
                        <div>
                            <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-3 block">Selected Projects</span>
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter">WORKS</h2>
                        </div>
                        <ArrowRight className="w-8 h-8 md:w-12 md:h-12 text-muted-foreground" />
                    </div>
                </ScrollReveal>

                <div className="grid gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-16 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <ScrollReveal key={project.title} delay={0.1 + (index % 2) * 0.15} className={index % 2 === 1 ? "md:mt-16" : ""}>
                            <ProjectCard {...project} />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
