import { Code, Monitor, PenTool } from "lucide-react";
import { personalData } from "@/data/portfolioData";
import { AnimatedSection, AnimatedDiv } from "./AnimatedSection";

export const AboutSection = () => {
  const { bio } = personalData;

  const handleContactScroll = () => {
    const element = document.querySelector("#contact");
    if (element) {
      const offsetTop =
        element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <AnimatedSection id="about" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <AnimatedDiv className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-primary">Me</span>
          </h2>
        </AnimatedDiv>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <AnimatedDiv delay={0.1}>
              <h3 className="text-2xl font-semibold">{bio.title}</h3>
            </AnimatedDiv>

            {bio.description.map((paragraph, index) => (
              <AnimatedDiv key={index} delay={0.2 + index * 0.1}>
                <p className="text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              </AnimatedDiv>
            ))}

            {/* Call-to-Action Buttons */}
            <AnimatedDiv
              delay={0.4}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) {
                    const offsetTop = element.offsetTop - 80;
                    window.scrollTo({ top: offsetTop, behavior: "smooth" });
                  }
                }}
                className="cosmic-button text-center"
              >
                Get In Touch
              </button>
              <a
                href="/2025MyResume_CV.docx"
                download="2025MyResume_CV.docx"
                className="px-6 py-3 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-center"
              >
                Download CV
              </a>
            </AnimatedDiv>
          </div>

          {/* Right Column - Services Cards */}
          <div className="space-y-6">
            {[
              {
                icon: Code,
                title: "Front-end Development",
                description:
                  "Building responsive, performant web applications using React, Next.js, and modern JavaScript frameworks with clean, maintainable code architecture.",
              },
              {
                icon: Monitor,
                title: "UI/UX Design & Implementation",
                description:
                  "Creating intuitive user interfaces and experiences that blend aesthetic appeal with functional design principles and user-centered approaches.",
              },
              {
                icon: PenTool,
                title: "Graphic & Brand Design",
                description:
                  "Developing comprehensive brand identities, marketing materials, and visual assets that communicate brand values across digital and print media.",
              },
            ].map((service, index) => (
              <AnimatedDiv key={index} delay={0.3 + index * 0.1}>
                <div className="bg-card p-6 rounded-lg shadow-sm border border-border card-hover">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-semibold text-lg mb-2">
                        {service.title}
                      </h4>
                      <p className="text-muted-foreground">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};
