import { Button } from "@/components/ui/button";
import { Mail, Linkedin, ArrowRight, Users, Code, Globe } from "lucide-react";

const CTA = () => {
  const opportunities = [
    { icon: Users, text: "Full-time positions" },
    { icon: Code, text: "Contract opportunities" }, 
    { icon: Globe, text: "Remote collaboration" }
  ];

  const interests = [
    "Full-stack development",
    "AI integration projects", 
    "Educational technology"
  ];

  return (
    <section id="contact" className="bg-charcoal text-white scroll-mt-20">
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Ready to Build Something Amazing
          </h2>
          <p className="text-base sm:text-xl text-gray-300 mb-10 sm:mb-12 max-w-2xl mx-auto">
            Passionate about creating innovative web solutions that make a real impact. Ready to bring technical expertise, collaborative spirit, and problem-solving skills to your next project.
          </p>

          {/* Opportunities and Interests */}
          <div className="grid sm:grid-cols-2 gap-10 sm:gap-12 mb-12 sm:mb-16">
            {/* Available For */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-accent">Available for</h3>
              <div className="space-y-4">
                {opportunities.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={index} className="flex items-center gap-3 text-gray-300">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-accent" />
                      </div>
                      <span className="font-medium">{item.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interested In */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-accent">Interested in</h3>
              <div className="space-y-4">
                {interests.map((interest, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="font-medium">{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Button
              className="w-full sm:w-auto bg-accent hover:bg-accent-hover text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold inline-flex items-center justify-center gap-3 group text-base sm:text-lg shadow-large hover:shadow-xl transition-all duration-300"
              onClick={() => window.open('mailto:ramgoushik450@gmail.com', '_blank')}
            >
              <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Start a Conversation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              className="w-full sm:w-auto bg-white/10 border-white/20 text-white hover:bg-white/20 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold inline-flex items-center justify-center gap-3 text-base sm:text-lg backdrop-blur-sm"
              onClick={() => window.open('https://www.linkedin.com/in/goushik-ram-211310ga', '_blank')}
            >
              <Linkedin className="w-5 h-5" />
              View LinkedIn
            </Button>
          </div>

          {/* Professional Note */}
          <div className="mt-12 sm:mt-16 p-6 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
            <p className="text-gray-300 text-sm">
              Let's connect and discuss how we can collaborate to create exceptional digital experiences and drive innovation together.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;