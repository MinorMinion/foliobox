import { personalData } from "@/data/portfolioData";
import { AnimatedDiv } from "./AnimatedSection";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <AnimatedDiv delay={0.2}>
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-foreground font-medium">{personalData.name}</p>
              <p className="text-muted-foreground text-sm">{personalData.title}</p>
            </div>
            
            <div className="text-center">
              <p className="text-muted-foreground text-sm">
                © {currentYear} {personalData.name}. All rights reserved.
              </p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-muted-foreground text-sm">
                Built with React & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </footer>
    </AnimatedDiv>
  );
};