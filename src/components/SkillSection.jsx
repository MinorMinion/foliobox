import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { skillsData, skillCategories } from "@/data/portfolioData";
import { AnimatedSection, AnimatedDiv } from "./AnimatedSection";

// Import correct Lucide icons
import { 
  Atom, Code, Type, FileCode, Zap, GitBranch, Package, Container,
  Palette, Grid, Layout, Monitor, Move, Database, Layers, Network,
  Figma, PenTool, Image, Code2, Camera
} from "lucide-react";

// Map icon names to actual components
const iconComponents = {
  Atom, Code, Type, FileCode, Zap, GitBranch, Package, Container,
  Palette, Grid, Layout, Monitor, Move, Database, Layers, Network,
  Figma, PenTool, Image, Code2, Camera
};

export const SkillSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = activeCategory === "all" 
    ? skillsData 
    : skillsData.filter((skill) => skill.category === activeCategory);

  const getIconComponent = (iconName) => {
    const IconComponent = iconComponents[iconName];
    return IconComponent ? <IconComponent className="h-6 w-6" /> : <Code className="h-6 w-6" />;
  };

  return (
    <AnimatedSection id="skills" className="py-20 relative">
      <div className="container mx-auto max-w-5xl">
        <AnimatedDiv className="text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className="text-primary">Skills</span>
          </h2>
        </AnimatedDiv>
        
        <AnimatedDiv delay={0.1}>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </AnimatedDiv>

        {/* Category Filter Buttons */}
        <AnimatedDiv delay={0.2} className="flex flex-wrap justify-center gap-3 mb-12">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary text-foreground hover:bg-secondary/80 border border-border"
              )}
            >
              {category.name}
            </button>
          ))}
        </AnimatedDiv>
      </div>

      {/* Skills Display - Different layout for "All Skills" vs specific categories */}
      {activeCategory === "all" ? (
        // MARQUEE VIEW for "All Skills" - Full width scrolling card
        <AnimatedDiv delay={0.3} className="w-full">
          <div className="bg-card border-y border-border py-12 shadow-sm w-full">
            <div className="overflow-hidden w-full">
              <div className="flex animate-marquee whitespace-nowrap">
                {/* First set of skills */}
                {filteredSkills.map((skill, index) => (
                  <div
                    key={`first-${skill.name}`}
                    className="inline-flex flex-col items-center justify-center mx-8 min-w-[100px] group"
                  >
                    <div className="p-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 mb-3">
                      {getIconComponent(skill.icon)}
                    </div>
                    <span className="text-sm font-medium text-foreground text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
                {/* Duplicate set for seamless looping */}
                {filteredSkills.map((skill, index) => (
                  <div
                    key={`second-${skill.name}`}
                    className="inline-flex flex-col items-center justify-center mx-8 min-w-[100px] group"
                  >
                    <div className="p-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 mb-3">
                      {getIconComponent(skill.icon)}
                    </div>
                    <span className="text-sm font-medium text-foreground text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedDiv>
      ) : (
        // DETAILED VIEW for specific categories (inside container)
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredSkills.map((skill, index) => (
              <AnimatedDiv 
                key={skill.name} 
                delay={0.3 + (index * 0.05)}
                className="bg-card p-6 rounded-lg border border-border card-hover group"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    {getIconComponent(skill.icon)}
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="font-semibold text-foreground">{skill.name}</h3>
                    {skill.description && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {skill.description}
                      </p>
                    )}
                  </div>
                </div>
                
                {/* Skill Level Bar */}
                <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: skill.level + "%" }}
                  />
                </div>
                
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-muted-foreground">Proficiency</span>
                  <span className="text-sm font-medium text-primary">
                    {skill.level}%
                  </span>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredSkills.length === 0 && (
        <div className="container mx-auto max-w-5xl">
          <AnimatedDiv delay={0.3}>
            <div className="text-center py-12">
              <p className="text-muted-foreground">No skills found in this category.</p>
            </div>
          </AnimatedDiv>
        </div>
      )}
    </AnimatedSection>
  );
};