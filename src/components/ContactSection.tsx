"use client";

import { useState } from "react";
import { Mail, Phone, MessageSquare, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-base-100 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl font-bold font-display sm:text-4xl">Contact Details</h2>
          <div className="w-16 h-1 mx-auto bg-primary rounded-full"></div>
          <p className="text-base-content/70 max-w-lg mx-auto">
            Have an opening or looking to discuss a Quality Control role? Let's connect!
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details (Spans 5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold font-display mb-4">Direct Contact</h3>
            <p className="text-sm text-base-content/70 leading-relaxed mb-6">
              Feel free to reach out directly through any of these communication channels or use the contact form.
            </p>

            {/* Email Card */}
            <div className="card bg-base-200/50 border border-base-content/10 p-5 flex flex-row items-center gap-4 hover:border-primary/20 transition-all duration-300">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Mail className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider text-base-content/50 block font-semibold">Email Me</span>
                <a href="mailto:sutisadokkathin@gmail.com" className="font-medium text-base hover:text-primary break-all">
                  sutisadokkathin@gmail.com
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="card bg-base-200/50 border border-base-content/10 p-5 flex flex-row items-center gap-4 hover:border-primary/20 transition-all duration-300">
              <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                <Phone className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider text-base-content/50 block font-semibold">Call Me</span>
                <a href="tel:0987385426" className="font-medium text-base hover:text-primary">
                  098-738-5426
                </a>
              </div>
            </div>

            {/* Line ID Card */}
            <div className="card bg-base-200/50 border border-base-content/10 p-5 flex flex-row items-center gap-4 hover:border-primary/20 transition-all duration-300">
              <div className="p-3 bg-accent/10 rounded-xl text-accent">
                <MessageSquare className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider text-base-content/50 block font-semibold">Line ID</span>
                <span className="font-medium text-base select-all">sutisa9397</span>
              </div>
            </div>

            {/* Address Card */}
            <div className="card bg-base-200/50 border border-base-content/10 p-5 flex flex-row items-center gap-4 hover:border-primary/20 transition-all duration-300">
              <div className="p-3 bg-neutral/10 rounded-xl text-neutral-content" style={{ color: 'oklch(var(--nc))' }}>
                <MapPin className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider text-base-content/50 block font-semibold">Location</span>
                <span className="text-sm text-base-content/85 leading-relaxed">
                  9/2 Moo4, Chaiyakhram Subdistrict, Don Sak District, Surat Thani 84220, Thailand
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form Card (Spans 7 columns) */}
          <div className="lg:col-span-7">
            <div className="card bg-base-200 border border-base-content/10 p-8 shadow-sm">
              <h3 className="text-2xl font-bold font-display mb-6">Send a Message</h3>
              
              {isSent ? (
                <div className="alert alert-success flex items-start gap-3 p-6 rounded-xl animate-fade-in">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-success-content" />
                  <div>
                    <h4 className="font-bold text-success-content">Message Sent Successfully!</h4>
                    <p className="text-sm text-success-content/95 mt-1">
                      Thank you for contacting me. I will get back to you as soon as possible.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name and Email in Grid */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold">Your Name</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="input input-bordered input-primary w-full bg-base-100"
                      />
                    </div>
                    
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold">Email Address</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="input input-bordered input-primary w-full bg-base-100"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Subject</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="QC Internship Inquiry"
                      className="input input-bordered input-primary w-full bg-base-100"
                    />
                  </div>

                  {/* Message */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Message</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Write your message here..."
                      className="textarea textarea-bordered textarea-primary w-full bg-base-100"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="form-control pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-primary w-full gap-2 text-white font-semibold flex items-center justify-center rounded-lg shadow-md"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="loading loading-spinner"></span>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
