import { ExternalLink, Database, Brain, Smartphone, Mail, Code, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const featuredProject = {
    title: "Banyan Pro Platform Migration",
    description: "Led comprehensive database migration from SQL Server to MySQL, ensuring zero data loss and improved performance for educational platform serving thousands of users.",
    technologies: ["SQL Server", "MySQL", "Database Design", "Performance Optimization"],
    phases: [
      {
        title: "Analysis & Planning",
        description: "Assessed existing SQL Server architecture and planned migration strategy"
      },
      {
        title: "Data Migration", 
        description: "Migrated tables, functions, views, and stored procedures with integrity validation"
      },
      {
        title: "Testing & Optimization",
        description: "Collaborated with teams to test, validate, and optimize MySQL environment"
      },
      {
        title: "Production Deployment",
        description: "Successfully deployed optimized system for Ventra Health platform"
      }
    ]
  };

  const otherProjects = [
    {
      title: "AI Question Generator",
      description: "Integrated GPT-3.5 model with React.js frontend and Node.js backend for automated educational content creation",
      icon: Brain,
      technologies: ["React.js", "Node.js", "GPT-3.5", "AI Integration"]
    },
    {
      title: "Mobile App Integration",
      description: "Seamlessly integrated mobile app into BanyanPro using iframe communication",
      icon: Smartphone,
      technologies: ["Mobile Integration", "iframe", "JavaScript", "API Integration"]
    },
    {
      title: "LMS Ticketing Automation",
      description: "Implemented automated email notifications for ticketing system using HTML, JavaScript, C#, and SQL Server",
      icon: Mail,
      technologies: ["HTML", "JavaScript", "C#", "SQL Server", "Email Automation"]
    },
    {
      title: "LogBook Entry System",
      description: "Developed comprehensive academic logging system for Academy with three integrated modules",
      icon: Code,
      technologies: ["Web Development", "Database Design", "Academic Systems", "Module Integration"]
    }
  ];

  return (
    <section id="projects" className="bg-surface">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-section-title">Featured Projects & Innovation</h2>
          <p className="text-body text-lg max-w-2xl mx-auto">
            Showcasing complex technical projects and innovative solutions that drive real business impact.
          </p>
        </div>

        {/* Featured Project */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="card-professional p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Database className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-charcoal">{featuredProject.title}</h3>
                <div className="text-accent font-medium">Featured Project</div>
              </div>
            </div>

            <p className="text-body text-lg mb-8">{featuredProject.description}</p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-8">
              {featuredProject.technologies.map((tech, index) => (
                <span key={index} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>

            {/* Project Phases */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProject.phases.map((phase, index) => (
                <div key={index} className="bg-background rounded-lg p-4 border border-light-gray/50">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">
                      (index + 1).toString().padStart(2, '0')
                    </div>
                    <h4 className="font-semibold text-charcoal text-sm">{phase.title}</h4>
                  </div>
                  <p className="text-slate text-sm">{phase.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-accent/5 rounded-lg border border-accent/20">
              <div className="flex items-center gap-2 text-accent font-semibold">
                <CheckCircle className="w-5 h-5" />
                Collaborative Approach
              </div>
              <p className="text-slate text-sm mt-1">
                Successfully coordinated with QA teams and cross-functional stakeholders to ensure smooth project delivery and production deployment.
              </p>
            </div>
          </div>
        </div>

        {/* Other Projects */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-charcoal mb-8 text-center">Additional Projects</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {otherProjects.map((project, index) => {
              const IconComponent = project.icon;
              
              return (
                <div key={index} className="card-professional group hover:scale-105 transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <IconComponent className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-card-title">{project.title}</h4>
                    </div>
                  </div>

                  <p className="text-body mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 bg-surface text-slate rounded text-xs font-medium border border-light-gray/50">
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
