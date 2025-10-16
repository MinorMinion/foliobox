import { ArrowDown } from "lucide-react";
import { personalData } from "@/data/portfolioData";
import { motion } from "framer-motion";

export const HeroSection = () => {
  const { name, intro } = personalData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const handleProjectsScroll = () => {
    const element = document.querySelector("#projects");
    if (element) {
      const offsetTop =
        element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <motion.div
        className="container max-w-4xl mx-auto text-center z-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div className="space-y-6" variants={containerVariants}>
          <motion.h1
            className="text-4xl md:text-6xl font-bold tracking-wide"
            variants={itemVariants}
          >
            <span>{intro.greeting}</span>
            <br />
            <span className="text-primary">{name}</span>
          </motion.h1>

          <motion.h3
            className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto"
            variants={itemVariants}
          >
            {intro.role}
          </motion.h3>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            variants={itemVariants}
          >
            {intro.description}
          </motion.p>

          <motion.div className="pt-4" variants={itemVariants}>
            <motion.div className="pt-4" variants={itemVariants}>
              <button
                onClick={() => {
                  const element = document.getElementById("projects");
                  if (element) {
                    const offsetTop = element.offsetTop - 80;
                    window.scrollTo({ top: offsetTop, behavior: "smooth" });
                  }
                }}
                className="cosmic-button"
              >
                {intro.cta}
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.span
          className="text-sm text-muted-foreground mb-2"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Scroll
        </motion.span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="h-5 w-5 text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};
