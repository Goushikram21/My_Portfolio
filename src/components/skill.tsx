import type { CSSProperties } from "react";
import { Database, Globe, Server, Wrench, Palette, Sparkles } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Technologies",
      icon: Globe,
      skills: ["HTML5", "CSS3", "JavaScript", "Angular", "React.js", "Flutter", "Tailwind CSS"],
      description: "Creating responsive, dynamic user interfaces",
      hue: "221 83% 53%"
    },
    {
      title: "Backend Development",
      icon: Server,
      skills: ["Node.js", "Express.js", "ASP.NET Core Web API", ".NET 8", "C#"],
      description: "Building scalable server-side applications and APIs",
      hue: "262 83% 58%"
    },
    {
      title: "Database Management",
      icon: Database,
      skills: ["SQL Server", "MySQL"],
      description: "Designing efficient data structures and optimizing queries",
      hue: "158 64% 40%"
    },
    {
      title: "Tools & Version Control",
      icon: Wrench,
      skills: ["VS Code", "Visual Studio", "Postman", "GitLab"],
      description: "Collaborative development and workflow tooling",
      hue: "32 95% 48%"
    },
    {
      title: "UI Design",
      icon: Palette,
      skills: ["Figma"],
      description: "Designing and prototyping user interfaces",
      hue: "330 81% 55%"
    },
    {
      title: "AI-Assisted Development",
      icon: Sparkles,
      skills: ["Claude Code"],
      description: "Accelerating coding, debugging, and code review",
      hue: "191 91% 40%"
    }
  ];

  return (
    <section id="skills" className="bg-gradient-to-b from-muted/50 to-surface/60 dark:from-muted dark:to-surface scroll-mt-20">
      <div className="section-container">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-section-title">Technical Expertise</h2>
          <p className="text-body text-base sm:text-lg max-w-2xl mx-auto">
            Comprehensive skill set spanning modern web development technologies, from frontend frameworks to backend systems and database management.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;

              return (
                <div
                  key={index}
                  style={{ "--cat-hue": category.hue } as CSSProperties}
                  className="card-professional group hover:scale-105 transition-all duration-300"
                >
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-[hsl(var(--cat-hue)/0.12)] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[hsl(var(--cat-hue)/0.22)] transition-colors">
                      <IconComponent className="w-8 h-8 text-[hsl(var(--cat-hue))]" />
                    </div>
                    <h3 className="text-card-title text-lg mb-2">{category.title}</h3>
                    <p className="text-muted-foreground text-sm">{category.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.skills.map((skill, idx) => (
                      <div
                        key={idx}
                        className="bg-surface px-3 py-2 rounded-lg text-sm font-medium text-foreground text-center border border-border hover:border-[hsl(var(--cat-hue)/0.4)] hover:bg-[hsl(var(--cat-hue)/0.06)] transition-all duration-200"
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
          <div className="mt-12 sm:mt-16 text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-6 bg-gradient-to-r from-muted/50 to-surface/50 p-6 sm:p-8 rounded-2xl border border-border shadow-md">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">6</div>
                <div className="text-sm text-muted-foreground">Skill Categories</div>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">20+</div>
                <div className="text-sm text-muted-foreground">Technologies</div>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">2+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
