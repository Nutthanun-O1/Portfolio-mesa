
import { Award, Briefcase, CheckCircle, FlaskConical, Users } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      role: "Pathology Intern",
      organization: "Songklanagarind Hospital",
      period: "April - June 2026",
      icon: <FlaskConical className="h-5 w-5 text-white" />,
      badgeColor: "badge-primary",
      description:
        "Assisted in clinical pathology laboratory workflows and quality control (QC) protocols. Gained extensive practice working under biosafety parameters and handling analytical machinery.",
    },
    {
      role: "Startup Contestant",
      organization: "Startup Thailand League 2026",
      period: "Participated in 2026",
      icon: <Award className="h-5 w-5 text-white" />,
      badgeColor: "badge-secondary",
      description: (
        <span>
          Developed an innovative business concept and pitched a proposal for a{" "}
          <strong>
            "Bio-Polymer Spray Derived from Mangosteen Peel Extract to Inhibit
            Phytophthora and Prevent Root Rot in Economic Crops."
          </strong>{" "}
          Gained valuable pitch, presentation, and biochemical research application experience.
        </span>
      ),
    },
    {
      role: "Laboratory Assistant",
      organization: "Department of Biochemistry, Faculty of Science, PSU",
      period: "2025",
      icon: <Briefcase className="h-5 w-5 text-white" />,
      badgeColor: "badge-accent",
      description:
        "Upgraded chemical/biochemical laboratories (PR416 & PR420) to meet national ESPReL safety standards. Analyzed and summarized raw statistical laboratory test data using Microsoft Excel to assist research teams.",
    },
    {
      role: "Student Committee Member",
      organization: "Faculty of Science Student Club",
      period: "2024",
      icon: <Users className="h-5 w-5 text-white" />,
      badgeColor: "badge-neutral",
      description:
        "Coordinated large-scale faculty events, student activities, and demonstrated exceptional teamwork, problem-solving, and cross-team communication skills.",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-base-200/50 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl font-bold font-display sm:text-4xl">Work Experience</h2>
          <div className="w-16 h-1 mx-auto bg-primary rounded-full"></div>
          <p className="text-base-content/70 max-w-lg mx-auto">
            A chronological timeline of my internships, research contributions, and leadership roles.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <li key={exp.role + index}>
                  {/* Divider line before/after (handled automatically by daisyUI) */}
                  <div className="timeline-middle">
                    <div className="bg-primary p-2.5 rounded-full shadow border-4 border-base-100 flex items-center justify-center">
                      {exp.icon}
                    </div>
                  </div>

                  {/* Content Box */}
                  <div
                    className={`timeline-start md:text-end mb-10 ${
                      isEven ? "md:timeline-start" : "md:timeline-end md:text-start"
                    }`}
                  >
                    <time className="font-mono text-sm opacity-60 block mb-1.5">{exp.period}</time>
                    <div className="card bg-base-100 border border-base-content/10 shadow-sm p-6 space-y-3 hover:border-primary/20 transition-all duration-300">
                      <div className="flex flex-wrap items-center gap-2 justify-start md:justify-between">
                        <h3 className="font-bold text-lg font-display text-primary">{exp.role}</h3>
                        <span className={`badge ${exp.badgeColor} badge-sm font-semibold`}>
                          {exp.organization}
                        </span>
                      </div>
                      <p className="text-sm text-base-content/80 leading-relaxed text-justify">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                  
                  <hr className="bg-primary/20" />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
