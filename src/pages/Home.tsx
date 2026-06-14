import catoonVideos from "../assets/cartoon.mp4";

import { ParticleField } from "../components/ParticleField";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { usePageTransition } from "../context/PageTransitionContext";
import { RobotChatBubble } from "../components/RobotChatBubble";

const trendingItems = [
  { title: "Machine Learning", tag: "Skill", img: "🤖" },
  { title: "Deep Learning", tag: "Specialty", img: "🧠" },
  { title: "Game", tag: "Fun", img: "🎮" },
  { title: "NLP & RAG", tag: "Research", img: "🗣️" },
  { title: "ML Pipelines & Feature Engineering", tag: "Engineering", img: "🌉" },
  { title: "Generative AI", tag: "Innovation", img: "🧬" },
];

export function Home() {
  const { navigateTo } = usePageTransition();

  return (
    <div className="min-h-screen bg-netflix-black">
      {/* Hero section */}
      <div className="relative h-screen overflow-hidden">

        {/* GOT GIF BACKGROUND */}
        <div className="absolute inset-0 z-0">
         <video
            src={catoonVideos}
            autoPlay
            loop
            muted
            className="w-full h-full object-cover brightness-75"
          />
        </div>

        {/* Dark overlays lighter right side so Spline 3D is visible */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-netflix-black via-netflix-black/50 to-transparent" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-netflix-black/90 via-netflix-black/30 to-transparent" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/30 via-transparent to-netflix-black" />

        {/* Particles */}
        <div className="relative z-[2]">
          <ParticleField />
        </div>

        {/* Vignettes */}
        <div className="absolute inset-0 netflix-vignette" style={{ zIndex: 3 }} />
        <div className="absolute inset-0 netflix-vignette-left" style={{ zIndex: 3, opacity: 0.7 }} />

        {/* Hero content split layout */}
        <div className="relative z-10 h-full flex items-center px-6 md:px-16 max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between w-full gap-4 lg:gap-0">

            {/* Left side text content */}
            <div className="flex-1 max-w-2xl">
              {/* Netflix badge */}
              <div className="animate-slide-up stagger-1 mb-4">
                <div className="inline-flex items-center gap-3">
                  <div className="w-7 h-5 bg-netflix-red rounded-sm flex items-center justify-center">
                    <span className="text-white text-[10px] font-black">N</span>
                  </div>
                  <span className="text-netflix-gray text-xs font-bold tracking-[0.2em] uppercase">
                  O R I G I N A L &nbsp; S E R I E S
                  </span>
                </div>
              </div>

              {/* Name */}
              <div className="animate-slide-up stagger-2">
                <h1>
                  <span
                    className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-[110px] xl:text-[130px] leading-[0.85] text-white block"
                    style={{
                      letterSpacing: "0.04em",
                      textShadow: "0 0 40px rgba(229,9,20,0.5), 0 4px 20px rgba(0,0,0,0.8)",
                    }}
                  >
                    DIVYANSHU
                  </span>
                  <span
                    className="font-bebas text-4xl sm:text-6xl md:text-7xl lg:text-[90px] xl:text-[110px] leading-[0.85] text-netflix-red block"
                    style={{
                      letterSpacing: "0.06em",
                      textShadow: "0 0 60px rgba(229,9,20,0.6), 0 4px 20px rgba(0,0,0,0.8)",
                    }}
                  >
                    JYOTISHI
                  </span>
                </h1>
              </div>

              {/* Tags */}
              <div className="animate-slide-up stagger-3 mt-4 mb-4">
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <span className="maturity-badge bg-netflix-dark/80 border border-netflix-red/30">AI Engineer</span>
                  <span className="text-netflix-red text-sm font-bold">98% Match</span>
                  <span className="text-netflix-gray text-sm">2026</span>
                  <span className="px-2 py-0.5 border border-netflix-gray/40 text-netflix-gray text-[11px]">4K</span>
                  <span className="px-2 py-0.5 border border-netflix-red/40 text-netflix-red text-[11px] font-bold">HDR</span>
                </div>
                <div className="max-w-lg" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
                  <TextGenerateEffect
                    words="Heyy!! I am Divyanshu aspiring AI Engineer welcoming you to my portfolio. Experience a Netflix Like Vibe and Dive into my world of AI innovation, where I craft intelligent solutions that push the boundaries of technology. Explore my projects, skills, and journey."
                    className="text-sm md:text-base text-netflix-light/90"
                    duration={0.4}
                  />
                  <TextGenerateEffect
                    words="Here You can feel movie vibe, Forest Vibe, Gaming Vibe and Magical Hogwarts Vibe and last you can listen music here also, pure spotify vibe So go and Enjoy."
                    className="text-sm md:text-base text-netflix-light/90 mt-2"
                    duration={0.4}
                  />
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-netflix-gray text-xs">Starring:</span>
                  <span className="text-white text-xs">Python</span>
                  <span className="text-netflix-gray text-xs">•</span>
                  <span className="text-white text-xs">TensorFlow</span>
                  <span className="text-netflix-gray text-xs">•</span>
                  <span className="text-white text-xs">Agentic AI</span>
                  <span className="text-netflix-gray text-xs">•</span>
                  <span className="text-white text-xs">Deep Learning</span>
                  <span className="text-white text-xs">•</span>
                  <span className="text-white text-xs">RAG</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-3 animate-slide-up stagger-4">
                <button
                  data-magnetic
                  onClick={() => navigateTo("/resume")}
                  className="btn-netflix flex items-center gap-2 px-5 md:px-8 py-2.5 md:py-3 text-sm md:text-base rounded-[4px]"
                >
                  <svg className="w-6 h-6 md:w-7 md:h-7 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span className="font-bold pointer-events-none">Play Resume</span>
                </button>

                <button
                  data-magnetic
                  onClick={() => navigateTo("/skills")}
                  className="btn-netflix-outline flex items-center gap-2 px-5 md:px-8 py-2.5 md:py-3 text-sm md:text-base rounded-[4px]"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-bold pointer-events-none">My Skills</span>
                </button>
              </div>
            </div>

            {/* Right side Spline 3D scene */}
            <div className="relative flex-shrink-0 hidden md:block w-[280px] h-[360px] md:w-[340px] md:h-[440px] lg:w-[400px] lg:h-[520px] xl:w-[440px] xl:h-[560px]" style={{ overflow: 'visible' }}>
              {/* Manga speech bubble */}
              <RobotChatBubble />
              <Spotlight
                className="-top-40 left-0 md:left-20 md:-top-20"
                fill="#e50914"
              />
              {/* Ambient glow behind scene */}
              <div
                className="absolute inset-0 rounded-full blur-[60px] opacity-20"
                style={{ background: "radial-gradient(circle, #e50914 0%, #ff6b6b 40%, transparent 70%)" }}
              />
              <div className="w-full h-full animate-fade-in" style={{ animationDuration: '0.8s', overflow: 'visible' }}>
                <SplineScene
                  scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                  className="w-full h-full"
                  globalCursorTrack
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom episode bar */}
         <div className="absolute bottom-0 left-0 right-0 z-10 px-4 sm:px-8 md:px-16 pb-8 md:pb-12">
          <div className="max-w-[1700px] mx-auto flex items-center gap-2 sm:gap-4 opacity-60 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-netflix-red rounded-full" />
              <span className="text-[11px] text-netflix-gray font-bold tracking-wider uppercase">Season 1</span>
            </div>
            <span className="text-netflix-gray text-[11px] hidden sm:inline">•</span>
            <span className="text-[11px] text-netflix-gray hidden sm:inline">Episode: The Rise of an AI Engineer</span>
            <span className="text-netflix-gray text-[11px] hidden md:inline">•</span>
            <span className="text-[11px] text-netflix-gray hidden md:inline">Runtime: 1 hr 30 min</span>
          </div>
          <div className="max-w-[1400px] mx-auto mt-2">
            <div className="h-[3px] bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-netflix-red rounded-full w-[35%]" />
            </div>
          </div>
        </div>
      </div> 

      {/* Trending now row */}
      <div className="relative z-20 -mt-8 px-6 md:px-16 max-w-[1400px] mx-auto pb-16">
        <h2 className="font-bebas text-2xl md:text-3xl text-white mb-4 tracking-wider">
          Trending Now
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {trendingItems.map((item, i) => (
            <div
              key={i}
              data-magnetic
              className="netflix-card cursor-pointer group relative"
              style={{ animationDelay: `${i * 0.1}s` }}
              onClick={() => navigateTo(i < 2 ? "/skills" : "/projects")}
            >
              <div className="aspect-[2/3] bg-gradient-to-b from-[#2a0000] to-netflix-dark flex flex-col items-center justify-center p-4 relative overflow-hidden">
                <span className="absolute -left-2 bottom-0 font-bebas text-[100px] leading-none text-white/5 select-none">
                  {i + 1}
                </span>
                <span className="text-5xl mb-3 relative z-10 group-hover:scale-110 transition-transform duration-300">
                  {item.img}
                </span>
                <span className="text-white text-sm font-bold text-center relative z-10 leading-tight">
                  {item.title}
                </span>
                <span className="text-netflix-red text-[10px] font-bold mt-1 uppercase tracking-wider relative z-10">
                  {item.tag}
                </span>
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-netflix-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            </div>
          ))}
        </div>

        {/* Quick Navigation */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "About Me", desc: "The origin story behind the engineer", path: "/about", icon: "👤" },
            { title: "Projects", desc: "AI systems built for real-world impact", path: "/projects", icon: "🚀" },
            { title: "Contact", desc: "Let's build the future together", path: "/contact", icon: "📬" },
          ].map((item, i) => (
            <button
              data-magnetic
              key={i}
              onClick={() => navigateTo(item.path)}
              className="flex items-center gap-4 p-5 bg-netflix-dark hover:bg-netflix-hover rounded-md transition-all duration-300 group cursor-pointer text-left border border-white/5 hover:border-netflix-red/30"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">{item.icon}</span>
              <div>
                <h3 className="text-white font-bold text-sm group-hover:text-netflix-red transition-colors">
                  {item.title}
                </h3>
                <p className="text-netflix-gray text-xs mt-0.5">{item.desc}</p>
              </div>
              <svg className="w-5 h-5 text-netflix-gray ml-auto group-hover:text-netflix-red group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/5 py-6 px-6 md:px-16 max-w-[1400px] mx-auto">
        <p className="text-netflix-gray text-xs text-center">
          © 2024 Divyanshu Jyotishi. Engineered with precision. All rights reserved.
        </p>
      </div>
    </div>
  );
}
