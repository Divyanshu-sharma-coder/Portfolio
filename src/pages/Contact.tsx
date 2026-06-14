import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { FloatingRobot } from "../components/FloatingRobot";

// EmailJS config replace these with your own
// See setup instructions at the bottom of this file
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY   = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || "YOUR_PUBLIC_KEY";

const contactLinks = [
  {
    label: "Email",
    value: "divyanshusharma20062515@gmail.com",
    href: "mailto:divyanshusharma20062515@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://linkedin.com/in/divyanshu-jyotishi",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "View Repositories",
    href: "https://github.com/Divyanshu-sharma-coder?tab=repositories",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
];

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setStatus("sending");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: "Divyanshu",
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-netflix-black page-enter">
      <FloatingRobot size="sm" position="bottom-left" />
      {/* Hero */}
      <div className="relative h-[35vh] min-h-[280px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0000] via-netflix-black to-[#0a0000]" />
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-netflix-red/20 blur-[150px]" />
        </div>
        <div className="absolute inset-0 netflix-vignette-bottom" />

        <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-16 pb-8 max-w-[1400px] mx-auto">
          <div className="flex items-center gap-2 mb-3 animate-slide-up stagger-1">
            <div className="w-6 h-4 bg-netflix-red rounded-sm flex items-center justify-center">
              <span className="text-white text-[8px] font-black">N</span>
            </div>
            <span className="text-netflix-gray text-xs tracking-[0.2em] uppercase font-bold">C O N N E C T</span>
          </div>
          <h1 className="font-bebas text-5xl md:text-8xl text-white tracking-wider animate-slide-up stagger-2 text-shadow-netflix">
            LET'S BUILD TOGETHER
          </h1>
          <p className="text-netflix-gray text-sm mt-2 animate-slide-up stagger-3">
            If you're building the future — let's build it intelligently.
          </p>
        </div>
      </div>

      <div className="px-6 md:px-16 max-w-[1400px] mx-auto pb-16">
        <div className="grid lg:grid-cols-2 gap-10 mt-6">
          {/* Left contact links */}
          <div className="space-y-4">
            {contactLinks.map((link, i) => (
              <a
                data-magnetic
                key={i}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-netflix-dark rounded-md border border-white/5 hover:border-netflix-red/30 transition-all group block"
              >
                <div className="w-12 h-12 rounded-md bg-netflix-red/10 flex items-center justify-center text-netflix-red shrink-0 group-hover:bg-netflix-red group-hover:text-white transition-all duration-300">
                  {link.icon}
                </div>
                <div className="min-w-0">
                  <span className="text-netflix-gray/60 text-[11px] uppercase tracking-wider font-bold block">
                    {link.label}
                  </span>
                  <p className="text-white text-sm font-medium mt-0.5 truncate">{link.value}</p>
                </div>
                <svg className="w-5 h-5 text-netflix-gray ml-auto shrink-0 group-hover:text-netflix-red group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}

            {/* Location Card */}
            <div className="bg-netflix-dark rounded-md p-5 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">📍</span>
                <span className="text-netflix-gray/60 text-[11px] uppercase tracking-wider font-bold">Location</span>
              </div>
              <p className="text-white font-medium text-sm">Jaipur, Rajasthan, India</p>
              <p className="text-netflix-gray/50 text-xs mt-1">Open to remote opportunities worldwide</p>
            </div>

            {/* Availability */}
            <div className="bg-netflix-dark rounded-md p-5 border border-netflix-red/20">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-bold">Currently Available</span>
              </div>
              <p className="text-netflix-gray text-xs mt-2">Open to internships, full-time roles, and collaboration opportunities in AI/ML engineering.</p>
            </div>
          </div>

          {/* Right contact form */}
          <div>
            <form ref={formRef} onSubmit={handleSubmit} className="bg-netflix-dark rounded-md p-6 md:p-8 border border-white/5">
              <h3 className="font-bebas text-2xl text-white tracking-wider mb-6">SEND A MESSAGE</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-netflix-gray/60 uppercase tracking-wider font-bold mb-1.5 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-[4px] bg-[#333] border border-[#444] text-white text-sm placeholder-netflix-gray/40 focus:border-netflix-red focus:outline-none transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="text-xs text-netflix-gray/60 uppercase tracking-wider font-bold mb-1.5 block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-[4px] bg-[#333] border border-[#444] text-white text-sm placeholder-netflix-gray/40 focus:border-netflix-red focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="text-xs text-netflix-gray/60 uppercase tracking-wider font-bold mb-1.5 block">
                    Message
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 rounded-[4px] bg-[#333] border border-[#444] text-white text-sm placeholder-netflix-gray/40 focus:border-netflix-red focus:outline-none transition-colors resize-none"
                    placeholder="Let's build something extraordinary..."
                  />
                </div>

                <button
                  data-magnetic
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full btn-netflix py-3.5 text-sm rounded-[4px] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span className="font-bold">Sending...</span>
                    </>
                  ) : status === "sent" ? (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="font-bold">Message Sent!</span>
                    </>
                  ) : status === "error" ? (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-bold">Failed — Try Again</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      <span className="font-bold">Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* CTA Footer */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-netflix-dark via-[#1a0505] to-netflix-dark rounded-md p-10 border border-netflix-red/10">
            <div className="font-bebas text-4xl md:text-5xl text-white tracking-wider mb-3">
              READY TO COLLABORATE?
            </div>
            <p className="text-netflix-gray text-sm max-w-lg mx-auto mb-6">
              Whether it's AI research, building intelligent systems, or solving complex engineering challenges — I'm here to make an impact.
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-2 h-2 rounded-full bg-netflix-red animate-pulse" />
              <span className="text-netflix-red text-sm font-bold">Available for Opportunities</span>
              <div className="w-2 h-2 rounded-full bg-netflix-red animate-pulse" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/5 mt-12 pt-6">
          <p className="text-netflix-gray/30 text-xs text-center">
            © 2024 Divyanshu Jyotishi. Engineered with precision. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
