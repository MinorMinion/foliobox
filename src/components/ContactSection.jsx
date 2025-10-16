import { Mail, MapPin, Phone, Linkedin, Github, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { personalData } from "@/data/portfolioData";
import { useState } from "react";
import { AnimatedSection, AnimatedDiv } from "./AnimatedSection";

export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });
      
      // Show success message
      alert("Thank you for your message! I'll get back to you soon.");
    }, 2000);
  };

  return (
    <AnimatedSection id="contact" className="py-20 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <AnimatedDiv className="text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Get In <span className="text-primary">Touch</span>
          </h2>
        </AnimatedDiv>
        
        <AnimatedDiv delay={0.1}>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out.
            I'm always open to discussing new opportunities.
          </p>
        </AnimatedDiv>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <AnimatedDiv delay={0.2}>
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold">Contact Information</h3>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10 shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Email</h4>
                    <a
                      href={`mailto:${personalData.email}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {personalData.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10 shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Phone</h4>
                    <a
                      href={`tel:${personalData.phone}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {personalData.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10 shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Location</h4>
                    <span className="text-muted-foreground">
                      {personalData.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-6">
                <h4 className="font-medium mb-4 text-foreground">Connect With Me</h4>
                <div className="flex gap-4">
                  <a 
                    href={personalData.socialLinks?.github || "#"} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-card border border-border hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                    aria-label="GitHub"
                  >
                    <Github className="h-5 w-5 text-foreground/80" />
                  </a>
                  <a 
                    href={personalData.socialLinks?.linkedin || "#"} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-card border border-border hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5 text-foreground/80" />
                  </a>
                </div>
              </div>
            </div>
          </AnimatedDiv>

          {/* Contact Form */}
          <AnimatedDiv delay={0.3}>
            <div className="bg-card p-8 rounded-lg shadow-sm border border-border">
              <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-left text-foreground">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-left text-foreground">
                    Your Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Message Field - USING TEXTAREA */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-left text-foreground">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-vertical"
                    placeholder="Tell me about your project or how I can help you..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    "cosmic-button w-full flex items-center justify-center gap-2",
                    isSubmitting && "opacity-70 cursor-not-allowed"
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </AnimatedDiv>
        </div>
      </div>
    </AnimatedSection>
  );
};