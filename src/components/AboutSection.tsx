
import { BookOpen, Target, Calendar, Award } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-base-200/50 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl font-bold font-display sm:text-4xl">About Me</h2>
          <div className="w-16 h-1 mx-auto bg-primary rounded-full"></div>
          <p className="text-base-content/70 max-w-lg mx-auto">
            Get to know my academic background, career objectives, and research focus.
          </p>
        </div>

        {/* Bento Grid Content */}
        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* Objective & Introduction (Spans 7 columns on large screens) */}
          <div className="lg:col-span-7 flex flex-col justify-between card bg-base-100 border border-base-content/10 shadow-sm p-8 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Target className="h-5 w-5" />
                <span className="uppercase tracking-wider text-xs">Career Objective</span>
              </div>
              <h3 className="text-2xl font-bold font-display">
                Aspiring Quality Control (QC) Intern
              </h3>
              <p className="text-base-content/80 leading-relaxed text-justify">
                Currently an Applied Chemistry-Biology undergraduate student, I am seeking a Quality Control (QC) internship at **Chotiwat Manufacturing** from **November 2026 to March 2027**. 
              </p>
              <p className="text-base-content/80 leading-relaxed text-justify">
                Backed by hands-on clinical laboratory experience at the Department of Pathology, Songklanagarind Hospital, I excel in operating specialized analysis equipment (like Atomic Absorption Spectroscopy for heavy metals) and automated analyzers. I aim to apply rigorous chemical, microbiological, and safety standards to support and elevate your QC team's operations.
              </p>
            </div>
            
            {/* Quick Lab Focus Badges */}
            <div className="border-t border-base-content/10 pt-6 mt-4">
              <span className="text-sm font-semibold text-base-content/70 block mb-3">Key Laboratory Focus Area:</span>
              <div className="flex flex-wrap gap-2">
                <span className="badge badge-neutral p-3">Heavy Metal Analysis</span>
                <span className="badge badge-neutral p-3">Microbial Cultivation</span>
                <span className="badge badge-neutral p-3">ESPReL Lab Safety Compliance</span>
                <span className="badge badge-neutral p-3">ISO Quality Systems</span>
              </div>
            </div>
          </div>

          {/* Education & Academic Stats (Spans 5 columns on large screens) */}
          <div className="lg:col-span-5 grid gap-6">
            
            {/* Education Card */}
            <div className="card bg-base-100 border border-base-content/10 shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-2 text-secondary font-bold">
                <BookOpen className="h-5 w-5" />
                <span className="uppercase tracking-wider text-xs">Education</span>
              </div>
              <div>
                <h4 className="font-bold text-lg font-display">Prince of Songkla University</h4>
                <p className="text-sm text-base-content/60">Hat Yai, Songkhla, Thailand</p>
              </div>
              <div className="space-y-2 text-sm text-base-content/85">
                <p className="font-medium">
                  Bachelor of Science in Division of Health and Applied Sciences (Chemistry and Biology Program)
                </p>
                <div className="flex items-center gap-1.5 text-base-content/70">
                  <Calendar className="h-4 w-4" />
                  <span>Expected Graduation: 2027</span>
                </div>
              </div>
            </div>

            {/* GPAX Score Card */}
            <div className="card bg-gradient-to-br from-primary to-primary-focus text-primary-content shadow-md p-6 flex flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary-content/80 font-bold">
                  <Award className="h-5 w-5" />
                  <span className="uppercase tracking-wider text-xs">Academic Standing</span>
                </div>
                <h4 className="text-xl font-bold font-display text-white">Outstanding GPAX</h4>
                <p className="text-sm text-primary-content/90">Ranked highly in Chemistry & Biology major.</p>
              </div>
              <div className="bg-white/10 rounded-xl px-5 py-3 border border-white/20 text-center backdrop-blur-sm">
                <span className="text-xs uppercase tracking-wider block text-white/80 font-medium">Score</span>
                <span className="text-3xl font-extrabold text-white font-display">3.47</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
