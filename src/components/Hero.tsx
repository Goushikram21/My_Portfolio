import { Button } from "@/components/ui/button";
import { Mail, Linkedin, ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-workspace.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    aboutSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-background/80 to-surface/50 dark:from-background dark:to-surface pt-8 sm:pt-0">
      <div className="section-container flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
        {/* Left Content */}
        <div className="flex-1 space-y-6 sm:space-y-8 text-center lg:text-left">
          <h1 className="text-hero">Goushikram B.V</h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-muted-foreground">
            Web &amp; Mobile Application Developer
          </h2>
          <p className="text-body text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
            Experienced in developing and maintaining enterprise Learning
            Management System (LMS) applications — resolving production
            issues, building RESTful APIs with ASP.NET Core, and shipping a
            cross-platform Flutter mobile app with secure API integration.
            AI-assisted with Claude Code to improve development productivity
            and code quality.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              onClick={scrollToContact}
              className="btn-primary inline-flex items-center justify-center gap-2 group"
            >
              <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Get In Touch
            </Button>
            <Button
              variant="outline"
              className="btn-secondary inline-flex items-center justify-center gap-2"
              onClick={() =>
                window.open(
                  "https://www.linkedin.com/in/goushik-ram-211310ga",
                  "_blank"
                )
              }
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn Profile
            </Button>
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={scrollToAbout}
            className="hidden lg:flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group mt-12"
          >
            <span className="text-sm font-medium">Learn more about me</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative w-full max-w-md sm:max-w-lg mt-4 lg:mt-0">
          <div className="relative overflow-hidden rounded-2xl shadow-large">
            <img
              src={heroImage}
              alt="Professional developer workspace"
              className="w-full h-auto max-h-[500px] object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent"></div>
          </div>

          {/* Floating Stats */}
          <div className="glass-panel absolute bottom-3 left-2 sm:-bottom-6 sm:-left-6 rounded-xl p-3 sm:p-4 shadow-large text-center">
            <div className="text-xl sm:text-2xl font-bold text-foreground">2+</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Years Experience</div>
          </div>

          <div className="glass-panel absolute top-3 right-2 sm:-top-6 sm:-right-6 rounded-xl p-3 sm:p-4 shadow-large text-center">
            <div className="text-xl sm:text-2xl font-bold text-foreground">4+</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Projects Completed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
