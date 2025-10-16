import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { projectsData, personalData } from "@/data/portfolioData";
import { AnimatedSection, AnimatedDiv } from "./AnimatedSection";

export const ProjectSection = () => {
  return (
    <AnimatedSection id="projects" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <AnimatedDiv className="text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Featured <span className="text-primary">Projects</span>
          </h2>
        </AnimatedDiv>

        <AnimatedDiv delay={0.1}>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Here are some of my featured projects. Each project was carefully crafted with 
            attention to detail, performance, and user experience.
          </p>
        </AnimatedDiv>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <AnimatedDiv key={project.id} delay={0.2 + (index * 0.1)}>
              <div className="group bg-card rounded-lg overflow-hidden shadow-sm border border-border card-hover">
                {/* Project Image */}
                <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="text-4xl mb-2">🚀</div>
                      <p className="text-sm text-muted-foreground">Project Image</p>
                      <p className="text-xs text-muted-foreground mt-1">{project.title}</p>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  {/* Project Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 text-xs font-medium border border-primary/20 rounded-full bg-primary/10 text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Project Title & Description */}
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Project Links */}
                  <div className="flex justify-between items-center pt-4 border-t border-border">
                    <div className="flex space-x-3">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/70 hover:text-primary transition-colors duration-300 p-2 hover:bg-primary/10 rounded"
                        aria-label={`View ${project.title} demo`}
                      >
                        <ExternalLink size={18} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/70 hover:text-primary transition-colors duration-300 p-2 hover:bg-primary/10 rounded"
                        aria-label={`View ${project.title} source code`}
                      >
                        <Github size={18} />
                      </a>
                    </div>
                    
                    {project.featured && (
                      <span className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded">
                        Featured
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedDiv>
          ))}
        </div>

        {/* GitHub CTA */}
        <AnimatedDiv delay={0.5}>
          <div className="text-center mt-12">
            <a 
              href={personalData.socialLinks?.github || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-button w-fit inline-flex items-center gap-2"
            >
              Check my GitHub
              <ArrowRight size={16} />
            </a>
          </div>
        </AnimatedDiv>
      </div>
    </AnimatedSection>
  );
};