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
    <section className="min-h-screen flex items-center bg-gradient-to-br from-background to-surface">
      <div className="section-container flex flex-col lg:flex-row items-center gap-12">
        {/* Left Content */}
        <div className="flex-1 space-y-8">
          <h1 className="text-hero">Goushik Ram B.V</h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate">
            Full Stack Web Developer
          </h2>
          <p className="text-body text-lg max-w-xl">
            Experienced full-stack developer passionate about building scalable
            web applications using cutting-edge technologies. Specialized in
            JavaScript ecosystems, React.js, and backend optimization.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={scrollToContact}
              className="btn-primary inline-flex items-center gap-2 group"
            >
              <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Get In Touch
            </Button>
            <Button
              variant="outline"
              className="btn-secondary inline-flex items-center gap-2"
              onClick={() =>
                window.open(
                  "https://linkedin.com/in/goushik-ram-211310ga",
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
            className="hidden lg:flex items-center gap-2 text-slate hover:text-charcoal transition-colors group mt-12"
          >
            <span className="text-sm font-medium">Learn more about me</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative w-full max-w-lg">
          <div className="relative overflow-hidden rounded-2xl shadow-large">
            <img
              src={heroImage}
              alt="Professional developer workspace"
              className="w-full h-auto max-h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent"></div>
          </div>

          {/* Floating Stats */}
          <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-large border border-light-gray/50 text-center">
            <div className="text-2xl font-bold text-charcoal">2+</div>
            <div className="text-sm text-slate">Years Experience</div>
          </div>

          <div className="absolute -top-6 -right-6 bg-white rounded-xl p-4 shadow-large border border-light-gray/50 text-center">
            <div className="text-2xl font-bold text-charcoal">5+</div>
            <div className="text-sm text-slate">Projects Completed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
