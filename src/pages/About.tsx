import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { FloatingRobot } from "../components/FloatingRobot";

export function About() {
  const highlights = [
    {
      icon: "🤖",
      title: "Machine Learning & AI System Design",
      desc: "Architecting intelligent systems that scale across enterprise environments with production-grade reliability.",
    },
    {
      icon: "🔬",
      title: "Deep Learning & Research & Implementation",
      desc: "Specialized in Deep Learning And have a intrest in implement the Tech usinh Research paper.",
    },
    {
      icon: "⚙️",
      title: "End-to-End ML Pipelines & feature Wngineering",
      desc: "From data ingestion to model deployment — owning the entire machine learning lifecycle.",
    },
    {
      icon: "🤖",
      title: "Generative AI & NLP with RAG",
      desc: "Building next-gen experiences with LLMs, transformers, NLP, and generative model architectures.",
    },
  ];

  const stats = [
    { value: "Microsoft", label: "Current Internship", icon: "🏢" },
    { value: "AI / ML", label: "Core Domain", icon: "🧠" },
    { value: "Deep Learning", label: "Specialization", icon: "🔮" },
    { value: "Jaipur, India", label: "Location", icon: "📍" },
  ];

  return (
    <div className="min-h-screen bg-netflix-black page-enter">
      <FloatingRobot size="md" position="top-right" />
      {/* Hero Banner */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0000] via-netflix-black to-[#0a0000]" />
        {/* Abstract background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-netflix-red/30 animate-glow-breathe" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-netflix-red/20 blur-[100px]" />
        </div>
        <div className="absolute inset-0 netflix-vignette-bottom" />

        <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-16 pb-10 max-w-[1400px] mx-auto">
          <div className="flex items-center gap-2 mb-3 animate-slide-up stagger-1">
            <div className="w-6 h-4 bg-netflix-red rounded-sm flex items-center justify-center">
              <span className="text-white text-[8px] font-black">N</span>
            </div>
            <span className="text-netflix-gray text-xs tracking-[0.2em] uppercase font-bold">D O C U M E N T A R Y</span>
          </div>
          <h1 className="font-bebas text-5xl md:text-8xl text-white tracking-wider animate-slide-up stagger-2 text-shadow-netflix">
            ABOUT DIVYANSHU
          </h1>
          <div className="flex items-center gap-3 mt-3 animate-slide-up stagger-3">
            <span className="text-green-400 text-sm font-bold">97% Match</span>
            <span className="text-netflix-gray text-sm">2026</span>
            <span className="maturity-badge bg-netflix-dark/80">AI Engineer</span>
            <span className="px-2 py-0.5 border border-netflix-gray/40 text-netflix-gray text-[11px]">4K</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 md:px-16 max-w-[1400px] mx-auto pb-16">
        {/* Main description area */}
        <div className="grid lg:grid-cols-3 gap-10 mt-8">
          {/* Left column synopsis */}
          <div className="lg:col-span-2 space-y-6 animate-slide-up stagger-3">
            <div className="space-y-4">
              <TextGenerateEffect
                words="I am an AI Engineer and builder driven by a simple belief: intelligence should reason, not just respond. Currently, I am an AI Engineer Intern at Microsoft India's R&D division, where I work on designing intelligent systems that combine machine learning, deep learning, and modern generative AI techniques to solve real-world problems at scale. My core strength lies in building reasoning-first AI systems — not surface-level chatbots. I have designed and implemented multiple agentic RAG architectures, including:"
                className="text-netflix-light text-base md:text-lg"
                duration={0.1}
              />
              <ul className="pl-4 space-y-2">
                <li className="text-netflix-gray text-sm ml-4 list-disc"><TextGenerateEffect words="Gemini Agentic RAG" className="text-netflix-gray text-sm inline" duration={0.1} /></li>
                <li className="text-netflix-gray text-sm ml-4 list-disc"><TextGenerateEffect words="DeepSeek Local RAG (offline, GPU-free, API-free)" className="text-netflix-gray text-sm inline" duration={0.1} /></li>
                <li className="text-netflix-gray text-sm ml-4 list-disc"><TextGenerateEffect words="CRAG and many more RAG based systems" className="text-netflix-gray text-sm inline" duration={0.1} /></li>
              </ul>
              <TextGenerateEffect
                words="My DeepSeek Local RAG was officially featured by deepseekhelp.org, along with a public walkthrough on its usage."
                className="text-netflix-light text-base md:text-lg"
                duration={0.1}
              />
            </div>
            <TextGenerateEffect
              words="Beyond engineering, I actively take leadership roles in both technical and community spaces. I am the Tech Coordinator at PU-INCENT, the largest Startup & Growth Club at my college, and also serve as a Coordinator for PRAYOGAM, a major technical fest. These roles involve managing tech initiatives, guiding teams, and translating complex ideas into actionable execution."
              className="text-netflix-gray text-base"
              duration={0.4}
            />
            <TextGenerateEffect
              words="I don't chase hype. I focus on systems, depth, and correctness. My long-term goal is to become a top-tier AI Engineer who builds trustworthy, production-ready intelligence systems — systems that think, verify, and earn their answers."
              className="text-netflix-gray text-base"
              duration={0.4}
            />

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  data-magnetic
                  className="bg-netflix-dark rounded-md p-4 border border-white/5 hover:border-netflix-red/30 transition-all group cursor-default"
                >
                  <span className="text-xl">{stat.icon}</span>
                  <div className="text-white font-bold text-sm mt-2 group-hover:text-netflix-red transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-netflix-gray text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column cast and details */}
          <div className="space-y-4 animate-slide-up stagger-4">
            <div>
              <span className="text-netflix-red font-bold text-base md:text-lg">Roles: </span>
              <TextGenerateEffect
                words="AI Engineer Intern, Deep Learning Specialist, Data Scientist, RAG & NLP Developer, Researcher"
                className="text-white text-[13px]"
                duration={0.1}
                inline
              />
            </div>
            <div>
              <span className="text-netflix-red font-bold text-base md:text-lg">Domains: </span>
              <TextGenerateEffect
                words="Machine Learning, Deep Learning, Generative AI, NLP & RAG"
                className="text-white text-[13px]"
                duration={0.1}
                inline
              />
            </div>
            <div>
              <span className="text-netflix-red font-bold text-base md:text-lg">Stack: </span>
              <TextGenerateEffect
                words="Python, TensorFlow, Github, Docker, Kubernetes, Azure"
                className="text-white text-[13px]"
                duration={0.1}
                inline
              />
            </div>
            <div className="pt-2">
              <span className="text-netflix-red font-bold text-base md:text-lg">This documentary: </span>
              <TextGenerateEffect
                words="Confident, visionary, research-driven. A story of engineering intelligence at the highest level."
                className="text-white text-[13px]"
                duration={0.1}
                inline
              />
            </div>
          </div>
        </div>

        {/* Capabilities Section */}
        <div className="mt-16">
          <h2 className="font-bebas text-2xl md:text-3xl text-white tracking-wider mb-6">
            Core Capabilities
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {highlights.map((item, i) => (
              <div
                key={i}
                data-magnetic
                className="netflix-card group p-6 cursor-default"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-white font-bold text-sm mb-2 group-hover:text-netflix-red transition-colors">
                  {item.title}
                </h3>
                <p className="text-netflix-gray text-xs leading-relaxed">{item.desc}</p>
                <div className="h-[2px] bg-netflix-red mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
