import { Calendar, Building, TrendingUp } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Software Engineer Intern",
      company: "MAANTT Global Services",
      location: "Chennai, India", 
      duration: "July 2023 - September 2023",
      type: "Internship",
      description: "Completed intensive React.js training, gained JavaScript expertise, and handled BanyanPro platform content management tasks with precision.",
      achievements: [
        "Completed comprehensive React.js training program",
        "Gained expertise in modern JavaScript development",
        "Managed BanyanPro platform content with high precision",
        "Collaborated with development teams on various projects"
      ]
    },
      {
      title: "Web Developer & Mobile Application Developer",
      company: "MAANTT Global Services",
      location: "Chennai, India",
      duration: "September 2023 - Present",
      type: "Full-time",
      description: "Leading innovative projects that transform educational technology. MAANTT specializes in platform-based solutions for corporate talent development and tech-enabled learning for educational institutes.",
      achievements: [
        "Built a cross-platform LMS mobile application using Flutter with an ASP.NET Core Web API backend",
        "Developed RESTful APIs for authentication, course, and assignment management with secure integration",
        "Leveraged AI-assisted development tools (Claude Code) to improve development efficiency, debugging, and code quality",
        "Automated the enrollment feed monitoring process, eliminating the need for daily manual checks",
        "Designed a Question Generation app integrated with the GPT-3.5 model using React.js and Node.js"
      ]
    }
  ];

  return (
    <section id="experience" className="bg-background/60 dark:bg-background scroll-mt-20">
      <div className="section-container">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-section-title">Professional Journey</h2>
          <p className="text-body text-base sm:text-lg max-w-2xl mx-auto">
            My career progression in full-stack development, showcasing growth from intern to leading complex projects.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 sm:left-8 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border"></div>

            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex items-center mb-12 sm:mb-16 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline Dot */}
                <div className="absolute left-4 sm:left-8 md:left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-2 md:-translate-x-2 border-4 border-background shadow-medium z-10"></div>

                {/* Content Card */}
                <div className={`card-professional ml-10 sm:ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-card-title">{exp.title}</h3>
                      <div className="flex items-center gap-2 text-accent font-medium mb-2">
                        <Building className="w-4 h-4" />
                        {exp.company}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.duration}
                        </div>
                        <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-body mb-4">{exp.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-foreground font-medium">
                      <TrendingUp className="w-4 h-4" />
                      Key Achievements
                    </div>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;