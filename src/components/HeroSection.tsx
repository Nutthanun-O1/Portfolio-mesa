
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, GraduationCap, Award, FileText } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-transparent to-base-100 py-16 md:py-24">
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 -left-12 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
      <div className="absolute top-1/3 -right-12 h-64 w-64 rounded-full bg-secondary/10 blur-3xl"></div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] items-center">
          {/* Hero Content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
              <GraduationCap className="h-4 w-4" />
              <span>Seeking QC Internship (Nov 2026 - Mar 2027)</span>
            </div>
            
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl font-display">
              Hi, I'm <span className="text-primary bg-clip-text">Sutisa Dokkathin</span>
            </h1>

            <p className="text-lg text-base-content/85 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              An Applied Chemistry-Biology student at Prince of Songkla University, passionate about Quality Control (QC) and food safety. Equipped with hands-on experience in atomic absorption spectroscopy (AAS), microbiological techniques, and laboratory safety standards.
            </p>

            {/* Quick Details Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
              <div className="badge badge-outline gap-1.5 p-3.5 border-base-content/20 text-base-content/80">
                <MapPin className="h-3.5 w-3.5" />
                <span>Surat Thani, Thailand</span>
              </div>
              <div className="badge badge-outline gap-1.5 p-3.5 border-base-content/20 text-base-content/80">
                <Award className="h-3.5 w-3.5" />
                <span>GPAX: 3.47</span>
              </div>
              <div className="badge badge-accent gap-1.5 p-3.5 font-medium">
                <span>Chemistry & Biology Program</span>
              </div>
            </div>

            {/* Quick Contact Links */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-base-content/70">
              <a href="mailto:sutisadokkathin@gmail.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                <span>sutisadokkathin@gmail.com</span>
              </a>
              <a href="tel:0987385426" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                <span>0987-385-426</span>
              </a>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              <Link href="#contact" className="btn btn-primary px-8 rounded-lg shadow-md hover:shadow-lg transition-all">
                Get In Touch
              </Link>
              <Link href="#experience" className="btn btn-outline border-base-content/25 px-8 rounded-lg hover:bg-base-200 transition-all">
                View Experience
              </Link>
            </div>
          </div>

          {/* Profile Picture */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Outer decorative ring */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary to-secondary opacity-75 blur transition duration-1000 group-hover:duration-200 group-hover:opacity-100"></div>
              
              {/* Card wrapper */}
              <div className="relative bg-base-100 p-2.5 rounded-2xl shadow-xl border border-base-content/10">
                <div className="relative h-64 w-48 sm:h-80 sm:w-60 overflow-hidden rounded-xl">
                  <Image
                    src="/profile/profile.jpg"
                    alt="Sutisa Dokkathin"
                    fill
                    priority
                    sizes="(max-width: 640px) 192px, 300px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
