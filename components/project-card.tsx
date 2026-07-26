"use client"

import { useRouter } from "next/navigation"
import Image from "next/image"
import { ArrowUpRight, Github } from "lucide-react"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ProjectCardProps {
    title: string
    category: string
    year: string
    image: string
    tags: string[]
    href: string
    github?: string
}

export function ProjectCard({ title, category, year, image, tags, href, github }: ProjectCardProps) {
    const router = useRouter()

    const handleCardClick = () => {
        window.open(href, "_blank", "noopener,noreferrer")
    }

    const handleGithubClick = (e: React.MouseEvent) => {
        e.stopPropagation()
        window.open(github, "_blank", "noopener,noreferrer")
    }

    return (
        <div
            onClick={handleCardClick}
            className="group block cursor-pointer"
            role="link"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleCardClick() }}
        >
            <Card className="border-0 bg-transparent shadow-none overflow-hidden">
                <CardHeader className="p-0 mb-3 sm:mb-4">
                    <div className="flex items-center justify-between border-b border-border/50 pb-2 mb-2 text-[10px] sm:text-xs font-mono uppercase text-muted-foreground">
                        <span>{category}</span>
                        <span>{year}</span>
                    </div>
                    <CardTitle className="text-xl sm:text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors duration-300">
                        {title}
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0 relative aspect-video overflow-hidden rounded-lg border border-border/50 bg-muted">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                        <span className="text-sm font-medium text-white">View Project</span>
                        <div className="flex items-center gap-2">
                            {github && (
                                <a
                                    href={github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => { e.stopPropagation() }}
                                    className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-colors"
                                    aria-label="View source code"
                                >
                                    <Github className="w-4 h-4 text-white" />
                                </a>
                            )}
                            <span className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
                                <ArrowUpRight className="w-4 h-4 text-white" />
                            </span>
                        </div>
                    </div>
                    {/* Mobile: always-visible GitHub link */}
                    {github && (
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => { e.stopPropagation() }}
                            className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm p-2 rounded-full hover:bg-black/70 transition-colors md:hidden z-10"
                            aria-label="View source code"
                        >
                            <Github className="w-3.5 h-3.5 text-white" />
                        </a>
                    )}
                </CardContent>
                <CardFooter className="p-0 pt-4 gap-2 flex-wrap items-center">
                    <div className="flex flex-wrap gap-2 flex-1">
                        {tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="rounded-full px-3 py-1 text-xs font-normal border border-border/30 hover:border-primary/30 transition-colors">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                    {github && (
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handleGithubClick}
                            className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors shrink-0"
                        >
                            <Github className="w-3.5 h-3.5" />
                            Source
                        </a>
                    )}
                </CardFooter>
            </Card>
        </div>
    )
}
