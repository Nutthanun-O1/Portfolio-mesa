"use client";

import { useState, useEffect } from "react";
import { 
  Award, 
  Search, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  BookOpen, 
  Users, 
  FlaskConical, 
  Briefcase, 
  GraduationCap 
} from "lucide-react";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  category: string;
  icon: React.ReactNode;
}

export default function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const certificatesList: Certificate[] = [
    {
      id: "pathology-intern",
      title: "Clinical Pathology Internship",
      issuer: "Songklanagarind Hospital",
      date: "April - June 2026",
      category: "Professional",
      image: "/certificate/Inturnship.jpg",
      icon: <FlaskConical className="h-4 w-4" />,
      description: "Completed professional internship in clinical pathology, gaining extensive practice in biological safety standards, operating automated chemical analyzers, and executing QC protocols."
    },
    {
      id: "bioinformatics",
      title: "Basic Bioinformatics Training",
      issuer: "Faculty of Science, PSU",
      date: "2026",
      category: "Academic",
      image: "/certificate/BasicBipinfomatics.jpg",
      icon: <BookOpen className="h-4 w-4" />,
      description: "Certified in computational biology tools, biological databases retrieval, sequence analysis, and alignment algorithms."
    },
    {
      id: "startup-thailand",
      title: "Startup Thailand League Competitor",
      issuer: "National Innovation Agency (NIA)",
      date: "2026",
      category: "Extracurricular",
      image: "/certificate/Startup-Thailand-league.jpg",
      icon: <Award className="h-4 w-4" />,
      description: "Pitched a biochemical project proposal for mangosteen peel bio-polymer spray to prevent root rot in economic crops, gaining experience in pitching to VC judges."
    },
    {
      id: "young-entrepreneur",
      title: "PSU Young Entrepreneur Boot Camp",
      issuer: "Prince of Songkla University",
      date: "2025",
      category: "Extracurricular",
      image: "/certificate/PSU-Young-entrepreneur.jpg",
      icon: <Briefcase className="h-4 w-4" />,
      description: "Participated in an intensive business model bootcamp focusing on lean design, product prototyping, and entrepreneurship foundations."
    },
    {
      id: "job-application",
      title: "Job Application Readiness Workshop",
      issuer: "Student Development Division, PSU",
      date: "2025",
      category: "Professional",
      image: "/certificate/get-ready-for-job-Application.jpg",
      icon: <Briefcase className="h-4 w-4" />,
      description: "Successfully completed training modules in career preparation, professional resume building, and mock job interviews."
    },
    {
      id: "academic-excellence",
      title: "Academic Excellence Award",
      issuer: "Faculty of Science, PSU",
      date: "2025",
      category: "Academic",
      image: "/certificate/ผลการเรียนดีเด่น.jpg",
      icon: <GraduationCap className="h-4 w-4" />,
      description: "Awarded recognition for achieving top tier Grade Point Average (GPAX) performance in the Chemistry & Biology major."
    },
    {
      id: "student-activist",
      title: "Exemplary Student Activist Award",
      issuer: "Faculty of Science Student Club, PSU",
      date: "2026",
      category: "Extracurricular",
      image: "/certificate/นักกิจกรรมตัวอย่าง.jpg",
      icon: <Users className="h-4 w-4" />,
      description: "Recognized as an exemplary student activist for exceptional leadership and contributions to coordinating student club activities."
    },
    {
      id: "wit-phakphum",
      title: "Wit Phakphum Pride of Science Achievement",
      issuer: "Faculty of Science, PSU",
      date: "2025",
      category: "Extracurricular",
      image: "/certificate/วิทย์ภาคภูมิ.jpg",
      icon: <Award className="h-4 w-4" />,
      description: "Awarded the prestigious 'Wit Phakphum' recognition representing the Pride of Faculty of Science for outstanding showcase representations."
    },
    {
      id: "peer-tutors",
      title: "Peer Tutors Project (Friends Help Friends)",
      issuer: "Faculty of Science, PSU",
      date: "2025",
      category: "Academic",
      image: "/certificate/โครงการเพื่อนช่วยเพื่อน.jpg",
      icon: <Users className="h-4 w-4" />,
      description: "Volunteered as an academic peer tutor, helping classmates review and study biochemical and chemical materials to achieve better course results."
    }
  ];

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
      }
    };
    if (selectedCert) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert]);

  const openModal = (cert: Certificate, index: number) => {
    setSelectedCert(cert);
    setActiveIdx(index);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (activeIdx + 1) % certificatesList.length;
    setSelectedCert(certificatesList[nextIdx]);
    setActiveIdx(nextIdx);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIdx = (activeIdx - 1 + certificatesList.length) % certificatesList.length;
    setSelectedCert(certificatesList[prevIdx]);
    setActiveIdx(prevIdx);
  };

  return (
    <section id="certificates" className="py-20 bg-base-100 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl font-bold font-display sm:text-4xl">Certificates & Achievements</h2>
          <div className="w-16 h-1 mx-auto bg-primary rounded-full"></div>
          <p className="text-base-content/70 max-w-lg mx-auto">
            A gallery of academic accomplishments, training certifications, and leadership recognitions.
          </p>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificatesList.map((cert, index) => (
            <div
              key={cert.id}
              onClick={() => openModal(cert, index)}
              className="card bg-base-200/50 hover:bg-base-200 border border-base-content/10 hover:border-primary/30 transition-all duration-300 group cursor-pointer overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md"
            >
              {/* Image Preview */}
              <div className="relative aspect-[4/3] bg-base-300 overflow-hidden border-b border-base-content/10">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                {/* Visual Hover Overlay */}
                <div className="absolute inset-0 bg-base-300/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 backdrop-blur-[1.5px]">
                  <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-primary-content shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                    <Search className="h-5 w-5" />
                  </div>
                </div>
                {/* Category Badge */}
                <div className="absolute top-3 right-3">
                  <span className="badge badge-neutral bg-base-300/90 text-xs px-2.5 py-1 backdrop-blur-sm border border-base-content/10 font-medium font-sans">
                    {cert.category}
                  </span>
                </div>
              </div>

              {/* Card Description */}
              <div className="card-body p-6 flex flex-col justify-between flex-grow space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs text-base-content/60 font-medium">
                    <span className="flex items-center gap-1">
                      {cert.icon}
                      {cert.issuer}
                    </span>
                  </div>
                  <h3 className="font-bold text-base leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-base-content/75 line-clamp-3 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="border-t border-base-content/10 pt-3 flex items-center justify-between text-xs font-semibold text-primary/80 group-hover:text-primary">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {cert.date}
                  </span>
                  <span className="underline group-hover:no-underline transition-all">
                    View Full Screen
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Detailed View */}
      {selectedCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300 animate-fadeIn"
          onClick={() => setSelectedCert(null)}
        >
          <div 
            className="relative w-full max-w-4xl bg-base-200 border border-base-content/15 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Carousel Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-base-100/95 border border-base-content/10 flex items-center justify-center text-base-content hover:text-primary shadow-lg transition-all duration-200 z-10 hover:scale-105"
              aria-label="Previous certificate"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-base-100/95 border border-base-content/10 flex items-center justify-center text-base-content hover:text-primary shadow-lg transition-all duration-200 z-10 hover:scale-105"
              aria-label="Next certificate"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Close buttons */}
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-base-100/95 border border-base-content/10 flex items-center justify-center text-base-content hover:text-primary hover:bg-base-200 transition-all duration-200 z-10 hover:scale-105"
              aria-label="Close credentials view"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left: Certificate Image Container */}
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] md:min-h-[500px]">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full h-full max-h-[45vh] md:max-h-[75vh] object-contain"
              />
              {/* Bottom Carousel Indicator overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-4 py-2 text-center text-[10px] md:text-xs text-white/80 border-t border-white/5 backdrop-blur-sm">
                Image {activeIdx + 1} of {certificatesList.length} - Swipe or use arrows to navigate
              </div>
            </div>

            {/* Right: Certificate metadata info panel */}
            <div className="w-full md:w-[340px] p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-base-content/10 bg-base-200 overflow-y-auto max-h-[40vh] md:max-h-none">
              <div className="space-y-4">
                <div className="flex justify-between items-center gap-2">
                  <span className="badge badge-primary badge-sm font-semibold py-2 px-2.5">
                    {selectedCert.category}
                  </span>
                  <span className="text-xs text-base-content/60 font-medium flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {selectedCert.date}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold font-display leading-tight text-primary">
                  {selectedCert.title}
                </h3>
                
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-base-content/50 block uppercase tracking-wider">Issuer</span>
                  <span className="text-sm font-medium text-base-content/90 flex items-center gap-1.5">
                    {selectedCert.icon}
                    {selectedCert.issuer}
                  </span>
                </div>

                <div className="space-y-1 pt-1">
                  <span className="text-xs font-semibold text-base-content/50 block uppercase tracking-wider">About the Achievement</span>
                  <p className="text-sm text-base-content/80 leading-relaxed text-justify">
                    {selectedCert.description}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-base-content/10">
                <button
                  onClick={() => setSelectedCert(null)}
                  className="btn btn-outline border-base-content/20 hover:bg-base-300 w-full rounded-lg transition-colors font-semibold"
                >
                  Close View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
