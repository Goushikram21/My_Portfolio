import { Code, Database, Globe, GitBranch, Layers, Server } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Technologies",
      icon: Globe,
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "AngularJS", "Tailwind CSS"],
      description: "Creating responsive, dynamic user interfaces"
    },
    {
      title: "Backend Development", 
      icon: Server,
      skills: ["Node.js", "Express.js", "C#"],
      description: "Building scalable server-side applications and APIs"
    },
    {
      title: "Database Management",
      icon: Database,
      skills: ["MySQL", "SQL Server"],
      description: "Designing efficient data structures and optimizing queries"
    },
    {
      title: "Version Control",
      icon: GitBranch,
      skills: ["Git", "GitLab"],
      description: "Collaborative development and code management"
    }
  ];

  return (
    <section id="skills" className="bg-gradient-to-b from-light-gray to-surface py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-section-title">Technical Expertise</h2>
          <p className="text-body text-lg max-w-2xl mx-auto text-slate">
            Comprehensive skill set spanning modern web development technologies, from frontend frameworks to backend systems and database management.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              
              return (
                <div
                  key={index}
                  className="card-professional group hover:scale-105 transition-all duration-300 bg-gradient-card"
                >
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                      <IconComponent className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-card-title text-lg mb-2">{category.title}</h3>
                    <p className="text-slate text-sm">{category.description}</p>
                  </div>

                  <div className="space-y-3">
                    {category.skills.map((skill, idx) => (
                      <div
                        key={idx}
                        className="bg-surface px-3 py-2 rounded-lg text-sm font-medium text-charcoal text-center border border-light-gray/50 hover:border-accent/30 hover:bg-accent/5 transition-all duration-200"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Skills Summary */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-6 bg-gradient-to-r from-light-gray/50 to-surface/50 p-8 rounded-2xl border border-light-gray/50 shadow-md">
              <div className="text-center">
                <div className="text-3xl font-bold text-charcoal">4</div>
                <div className="text-sm text-slate">Skill Categories</div>
              </div>
              <div className="w-px h-12 bg-light-gray/50"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-charcoal">12+</div>
                <div className="text-sm text-slate">Technologies</div>
              </div>
              <div className="w-px h-12 bg-light-gray/50"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-charcoal">2+</div>
                <div className="text-sm text-slate">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
