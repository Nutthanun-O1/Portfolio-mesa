
import { FlaskConical, Dna, ShieldCheck, Cpu, Users } from "lucide-react";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Analytical Chemistry",
      icon: <FlaskConical className="h-8 w-8 text-emerald-500" />,
      skills: [
        "Atomic Absorption Spectroscopy (AAS)",
        "Heavy metal detection (Zn, Cu, Li)",
        "Automated analyzers operation",
        "Sample preparation & titration",
      ],
      description: "Proficient in spectroscopic methods and heavy metal quantitative analysis.",
    },
    {
      title: "Microbiology",
      icon: <Dna className="h-8 w-8 text-blue-500" />,
      skills: [
        "Aseptic techniques",
        "Microbial cultivation",
        "MIC/MBC determination",
        "Bacterial smear & staining",
      ],
      description: "Skilled in contamination prevention and evaluating antimicrobial efficacy.",
    },
    {
      title: "Standards & Safety",
      icon: <ShieldCheck className="h-8 w-8 text-amber-500" />,
      skills: [
        "ESPReL safety management",
        "ISO quality standards",
        "Laboratory hazard control",
        "Chemical inventory tracking",
      ],
      description: "Thorough understanding of laboratory biosafety regulations and ISO protocols.",
    },
    {
      title: "Software & AI",
      icon: <Cpu className="h-8 w-8 text-purple-500" />,
      skills: [
        "Microsoft Excel (Data analysis)",
        "Statistical laboratory analysis",
        "AI-assisted modeling tools",
        "Lab info management systems",
      ],
      description: "Proficient in translating raw testing results into clean, actionable analytical data.",
    },
    {
      title: "Interpersonal",
      icon: <Users className="h-8 w-8 text-rose-500" />,
      skills: [
        "Excellent teamwork",
        "Inter-departmental comms",
        "Problem-solving agility",
        "Adaptive active listening",
      ],
      description: "Strong collaborative foundation developed through student government and lab projects.",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-base-100 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl font-bold font-display sm:text-4xl">Skills & Competency</h2>
          <div className="w-16 h-1 mx-auto bg-primary rounded-full"></div>
          <p className="text-base-content/70 max-w-lg mx-auto">
            A comprehensive breakdown of my chemical analysis, biological research, and core professional skills.
          </p>
        </div>

        {/* Grid Layout (Bento Grid Style) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`card bg-base-200/50 hover:bg-base-200 border border-base-content/10 hover:border-primary/30 transition-all duration-300 group ${
                index === 3 || index === 4 ? "lg:col-span-1" : ""
              }`}
            >
              <div className="card-body p-8 space-y-4">
                {/* Header Icon + Title */}
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-base-100 rounded-xl group-hover:scale-110 transition-transform duration-300 border border-base-content/5 shadow-sm">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-lg font-display group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Short Description */}
                <p className="text-sm text-base-content/70 leading-relaxed min-h-[3rem]">
                  {category.description}
                </p>

                {/* Skills Bullet List */}
                <div className="border-t border-base-content/10 pt-4">
                  <ul className="space-y-2.5">
                    {category.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2 text-sm text-base-content/85">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
