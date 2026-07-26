import { Database, Mail, Smartphone, Sparkles } from "lucide-react";

const Projects = () => {
  const featuredProject = {
    title: "Learning Management System (LMS) Mobile Application",
    description: "Built a cross-platform LMS mobile application using Flutter for Android and iOS, integrated with an ASP.NET Core Web API backend through secure API communication.",
    technologies: ["Flutter", "ASP.NET Core", ".NET 8", "REST API", "Claude Code"],
    phases: [
      {
        title: "Cross-Platform App",
        description: "Developed the LMS mobile app with Flutter for Android and iOS, integrated with the .NET backend"
      },
      {
        title: "Secure API Design",
        description: "Designed RESTful APIs using ASP.NET Core Web API for authentication, courses, and assignments"
      },
      {
        title: "Performance Tuning",
        description: "Optimized application performance and UX through efficient state management and API integration"
      },
      {
        title: "AI-Assisted Delivery",
        description: "Used Claude Code to accelerate coding, debugging, and code generation across the app"
      }
    ]
  };

  const otherProjects = [
    {
      title: "DataBase Migration",
      description: "Led the migration of SQL Server databases to MySQL for the Banyan Pro Skill platform, ensuring data integrity and performance optimization for production deployment.",
      icon: Database,
      technologies: ["SQL Server", "MySQL", "Database Design", "Performance Optimization"]
    },
    {
      title: "LMS Ticketing Automation",
      description: "Implemented automated email notifications in the LMS ticketing system to trigger alerts upon ticket submission and updates.",
      icon: Mail,
      technologies: ["JavaScript", "SQL Server", "Email Automation"]
    },
    {
      title: "Arignar App Integration into BanyanPro (LMS)",
      description: "Integrated the Arignar mobile application into the Banyan Pro platform using client-side browser-to-browser communication via iframe embedding, ensuring seamless user experience and session continuity without server-side dependencies.",
      icon: Smartphone,
      technologies: ["iframe", "JavaScript", "API Integration"]
    }
  ];

  return (
    <section id="projects" className="bg-surface/70 dark:bg-surface scroll-mt-20">
      <div className="section-container">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-section-title">Featured Projects & Innovation</h2>
          <p className="text-body text-base sm:text-lg max-w-2xl mx-auto">
            Showcasing complex technical projects and innovative solutions that drive real business impact.
          </p>
        </div>

        {/* Featured Project */}
        <div className="max-w-6xl mx-auto mb-12 sm:mb-16">
          <div className="card-professional p-5 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 shrink-0 bg-accent/10 rounded-lg flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">{featuredProject.title}</h3>
                <div className="text-accent font-medium">Featured Project</div>
              </div>
            </div>

            <p className="text-body text-base sm:text-lg mb-8">{featuredProject.description}</p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-8">
              {featuredProject.technologies.map((tech, index) => (
                <span key={index} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>

            {/* Project Phases */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {featuredProject.phases.map((phase, index) => (
                <div key={index} className="bg-background rounded-lg p-4 border border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {(index + 1).toString().padStart(2, '0')}
                    </div>
                    <h4 className="font-semibold text-foreground text-sm">{phase.title}</h4>
                  </div>
                  <p className="text-muted-foreground text-sm">{phase.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-accent/5 rounded-lg border border-accent/20">
              <div className="flex items-center gap-2 text-accent font-semibold">
                <Sparkles className="w-5 h-5" />
                AI-Assisted, Human-Owned
              </div>
              <p className="text-muted-foreground text-sm mt-1">
                Leveraged Claude Code to accelerate coding, debugging, and code generation while retaining full ownership of application architecture, implementation, and testing.
              </p>
            </div>
          </div>
        </div>

        {/* Other Projects */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-8 text-center">Additional Projects</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {otherProjects.map((project, index) => {
              const IconComponent = project.icon;

              return (
                <div key={index} className="card-professional group hover:scale-105 transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 shrink-0 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <IconComponent className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-card-title">{project.title}</h4>
                    </div>
                  </div>

                  <p className="text-body mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 bg-surface text-muted-foreground rounded text-xs font-medium border border-border">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
