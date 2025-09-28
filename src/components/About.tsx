import { MapPin, Phone, Mail, Globe } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="bg-surface">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-section-title">Contact & Location</h2>
          <p className="text-body text-lg max-w-2xl mx-auto">
            Ready to collaborate and bring innovative solutions to life. Let's
            connect and discuss your next project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Information */}
          <div className="card-professional space-y-6">
            <h3 className="text-card-title">Get In Touch</h3>

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="font-medium text-charcoal">Email</div>
                <a
                  href="mailto:ramgoushik450@gmail.com"
                  className="text-slate hover:text-accent transition-colors"
                >
                  ramgoushik450@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="font-medium text-charcoal">Phone</div>
                <a
                  href="tel:+919629075611"
                  className="text-slate hover:text-accent transition-colors"
                >
                  +91 9629075611
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="font-medium text-charcoal">LinkedIn</div>
                <a
                  href="https://linkedin.com/in/goushik-ram-211310ga"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate hover:text-accent transition-colors"
                >
                  linkedin.com/in/goushik-ram-211310ga
                </a>
              </div>
            </div>
          </div>

          {/* Location Information */}
          <div className="card-professional space-y-6">
            <h3 className="text-card-title">Location</h3>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="font-medium text-charcoal">Based in</div>
                <div className="text-slate">Virudhachalam, Cuddalore</div>
                <div className="text-slate">Tamil Nadu, India</div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-accent/5 rounded-lg border border-accent/20">
              <p className="text-sm text-slate">
                Open to remote opportunities and relocation for the right role
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
