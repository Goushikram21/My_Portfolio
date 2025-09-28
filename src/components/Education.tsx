import { GraduationCap, Award, BookOpen } from "lucide-react";

const Education = () => {
  const educationData = [
    {
      degree: "Master of Computer Application",
      institution: "Dr. M.G.R Educational And Research Institute",
      location: "Chennai",
      duration: "August 2021 - April 2023",
      cgpa: "8.4/10",
      level: "Master's"
    },
    {
      degree: "Bachelor of Science - Information Technology",
      institution: "Thanthai Hans Roever College",
      location: "Perambalur",
      duration: "June 2018 - April 2021",
      cgpa: "8.9/10",
      level: "Bachelor's"
    }
  ];

  return (
    <section id="education" className="bg-surface">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-section-title">Educational Background</h2>
          <p className="text-body text-lg max-w-2xl mx-auto">
            Strong academic foundation in computer science principles, software engineering, and information technology with consistently high performance.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {educationData.map((edu, index) => (
              <div key={index} className="card-professional group hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <GraduationCap className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-medium text-accent uppercase tracking-wide mb-1">
                      {edu.level}
                    </div>
                    <h3 className="text-card-title text-lg">{edu.degree}</h3>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-slate" />
                    <span className="font-medium text-charcoal">{edu.institution}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-slate text-sm">
                      {edu.location} • {edu.duration}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-light-gray/50">
                    <Award className="w-4 h-4 text-accent" />
                    <span className="font-semibold text-accent">CGPA: {edu.cgpa}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Academic Excellence Badge */}
          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-6 py-3 rounded-full border border-accent/20">
              <Award className="w-5 h-5" />
              <span className="font-semibold">Consistently High Academic Performance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;