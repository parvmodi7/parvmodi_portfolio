
import { ProjectCard } from "@/components/project-card"
import { ArrowRight } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const projects = [
    {
        title: "ALMA SMARTMINDS Ed-Tech Platform",
        category: "Ed-Tech Platform",
        year: "2026",
        image: "/images/Alma.png",
        tags: ["React", "TypeScript", "Vite", "Google API", "Tailwind CSS"],
        href: "https://edu-tech-lime.vercel.app/",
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
    {
        title: "MEDIMIND",
        category: "AI-Powered Healthcare Platform",
        year: "2024",
        image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2670&auto=format&fit=crop",
        tags: ["React", "Node.js", "MongoDB", "Vite", "Tailwind CSS", "WebSockets", "WebRTC", "AI/ML", "Google Gemini API"],
        href: "https://github.com/parvmodi7/Medimind",
    },
]

export function Works() {
    return (
        <section id="work" className="border-b py-12 md:py-24 ">
            <div className="container mx-auto px-4 md:px-6">
                <ScrollReveal animation="fade-right">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">WORKS</h2>
                        <ArrowRight className="w-8 h-8 md:w-12 md:h-12 text-muted-foreground" />
                    </div>
                </ScrollReveal>

                <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <ScrollReveal key={project.title} delay={0.1 + (index % 2) * 0.1} className={index % 2 === 1 ? "md:mt-16" : ""}>
                            <ProjectCard {...project} />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
