import { useState, useEffect, useCallback, type ReactNode } from "react";
import { Avatar3D } from "../components/Avatar3D";

// =========================================================================
// 🪄 CERTIFICATE STATIC ASSET IMPORTS (From src/certificate-assets/)
// =========================================================================
import claudeCert from "../certificate-assets/Anthropic-AI-Fluency.png";
import jpmorganCert from "../certificate-assets/JP Morgan Chase&Co.png";
import deloitteCert from "../certificate-assets/Deliotte-Data-Analyst.png";
import redbullCert from "../certificate-assets/RedBull-off-premise-Sales-job.png";
import Tensorflow from "../certificate-assets/Tensorflow-Developer-Certificate.png";
import Github from "../certificate-assets/GitHub.png";
import IBM from "../certificate-assets/IBM-Genrative-AI-Essential.png";
import Kaggle from "../certificate-assets/Kaggle-Advanced-Machine-Learning.png";

const experienceEntries = [
  { title: "AI Engineer Intern", org: "Microsoft India (R&D)", period: "2024 - Present", desc: "Building intelligent AI systems and scalable ML solutions for enterprise products. Researching transformer architectures and generative AI techniques." },
  { title: "Machine Learning Research Assistant", org: "University AI Lab", period: "2023 - 2024", desc: "Developed deep learning models for NLP tasks. Published research on attention mechanisms and sequence-to-sequence architectures." },
  { title: "Deep Learning Engineer", org: "AI Innovation Lab", period: "2023", desc: "Built end-to-end ML pipelines with automated training and deployment. Optimized model inference for production environments." },
  { title: "Teaching Assistant — AI & Data Science", org: "Department of Computer Science", period: "2022 - 2023", desc: "Mentored students in machine learning fundamentals. Designed coursework on neural networks, NLP, and computer vision." },
];
const certificationEntries = [
  { 
    name: "Mastery of the Thought-Whisper Spell", 
    org: "Anthropic Order of AI Fluency", 
    icon: "⚡", 
    image: claudeCert 
  },
  { 
    name: "Gringotts Ledger & Golden Arithmancy Diploma", 
    org: "JPMorgan Chase Wizarding Treasury", 
    icon: "🧪", 
    image: jpmorganCert 
  },
  { 
    name: "Order of Merlin, Third Class (Ministry Operations & Diplomacy)", 
    org: "Deloitte Council of Magical Governance", 
    icon: "🔮", 
    image: deloitteCert 
  },
  { 
    name: "Advanced Broomstick Maneuvers & Off-Premise Velocity Trial", 
    org: "Red Bull Quidditch Guild", 
    icon: "✨", 
    image: redbullCert 
  },
  { 
    name: "Supreme Alchemist Certification in Golem Architecture", 
    org: "Tensorflow Alchemy & DeepLearning.AI Guild", 
    icon: "🧠", 
    image: Tensorflow 
  },
  { 
    name: "High Inquisitor Credentials in Runes & Core Engineering", 
    org: "The Great Scroll of GitHub Verification", 
    icon: "🐙", 
    image: Github 
  },
  { 
    name: "Grand Magisterium Essentials in Homunculus Creation", 
    org: "IBM Great Library of Magical Frameworks", 
    icon: "🤖", 
    image: IBM 
  },
  { 
    name: "Grand Champion of the Triwizard Data Tournament", 
    org: "Kaggle Academy of Advanced Seer Studies", 
    icon: "📊", 
    image: Kaggle 
  },
];

const scrollResumeText = `# Divyanshu Jyotishi
**AI/ML Engineer Intern (Microsoft R&D)**
Jaipur, Rajasthan, India | divyanshusharma20062515@gmail.com
LinkedIn: linkedin.com/in/divyanshu-jyotishi-17729036b | GitHub: github.com/Divyanshu-sharma-coder

---

## Professional Summary
Driven and detail-oriented AI/ML engineer with proven expertise in designing and deploying scalable machine learning solutions. Currently an AI Engineer Intern at Microsoft India R&D, developing end-to-end AI systems and predictive models. Two-time Microsoft hackathon winner and Google Gemini Student Ambassador 2026, recognized for delivering innovative AI/ML prototypes and applications. Strong foundation in Python, deep learning, and data analytics, with hands-on experience building intelligent game AIs, generative AI agents, and RAG systems to solve complex real-world problems.

---

## Technical Skills
- **Machine Learning & AI:** TensorFlow, PyTorch, Scikit-learn, Keras, Hugging Face, Reinforcement Learning, Neural Networks, Generative AI (RAG, LLM), Natural Language Processing, Computer Vision
- **Programming & Tools:** Python, Pandas, NumPy, SQL, Git, Docker, Linux, GitHub, Streamlit, Jupyter, SAS, Tableau
- **Data & Analytics:** Feature Engineering, Predictive Modeling, Data Visualization, Statistical Analysis, Experimentation, A/B Testing
- **Project & Collaboration:** Agile/Scrum, Peer Mentoring, Technical Presentations, Cross-functional Teamwork, Open Source Development

---

## Experience

**AI Engineer Intern**
*Microsoft India R&D (Remote, Gurugram)* - Nov 2025 to May 2026
- Engineered and deployed large-scale machine learning models to address complex real-world problems, enhancing predictive accuracy and system efficiency.
- Designed end-to-end ML pipelines (data cleaning, feature engineering, model training, evaluation, deployment) using Python and industry-standard frameworks (TensorFlow, PyTorch).
- Developed interactive AI-driven prototypes, including intelligent game AI systems and predictive analytics tools, by integrating real-world datasets and domain knowledge.
- Collaborated with research and development teams to incorporate generative AI (Google Gemini, NLP) techniques, improving solution functionality, scalability, and user engagement.
- Conducted continuous experimentation with advanced AI methodologies (e.g., transformer models, reasoning algorithms) to optimize system performance and innovation.

**Gemini Student Ambassador (Campus Program)**
*Google - Campus Ambassador (Communique)* - Mar 2026 to Present
- Selected as a Google Gemini Student Ambassador to promote generative AI adoption on campus; organized and led workshops, hackathons, and demos focused on AI/ML tools.
- Educated 100+ peers on leveraging Google Gemini and other AI platforms for coding, projects, and assignments, significantly boosting AI literacy and engagement in the student community.
- Developed and delivered high-impact content and technical sessions, translating complex AI concepts (machine learning, NLP, computer vision) into accessible hands-on experiences.
- Built a strong AI-driven student network by mentoring and collaborating with campus organizations, fostering a culture of innovation and continuous learning.

---

## Selected Projects

- **GitHub MCP Agent (AI Repository Explorer):** Developed a production-ready Streamlit application that enables natural language queries on GitHub repositories. Leveraged Model Context Protocol (MCP) and an agent-based framework to analyze issues, pull requests, and code with zero hallucination. Implemented Dockerized GitHub MCP Server and OpenAI models to fetch and reason over verifiable repo data, producing structured, link-backed insights.
- **Multimodal AI Coding Agent:** Architected an open-source, multimodal AI system combining Google Gemini-Flash (vision) and OpenAI o3-mini for solving coding problems. Designed a pipeline where images or text prompts are parsed into coding tasks, auto-generated as Python solutions, and safely executed in an AST-validated, sandboxed environment. Employed agent orchestration and strict security checks to ensure robust, extendable code generation without runtime failures.
- **3D AI-Powered Game (Pygame):** Engineered a sophisticated first-person shooter-like environment using Pygame. Developed advanced AI agents with decision-making and state management capabilities, simulating realistic 3D perspectives and enemy behaviors. Focused on AI-driven gameplay mechanics (dynamic spawning, pathfinding, collision handling) and created a modular, scalable game architecture to blend game development with artificial intelligence research.
- **Agentic RAG System (Reasoned Retrieval-Augmented Generation):** Built an FAANG-style RAG pipeline with multiple AI agents (query rewriter, retriever, reasoner, verifier, reflector) using Google Gemini for planning and reasoning. Ensured response accuracy by enforcing strict rules: no hallucinations, grounded answers only from trusted context, and confidence-based answer acceptance. Integrated hybrid retrieval (BM25 + vector search) and feedback loops so the system iteratively refines answers until they meet confidence thresholds.
- **DeepSeek Local RAG Agent:** Created a private, offline RAG-based reasoning assistant using Ollama local LLMs and vector embeddings (Snowflake Arctic + Qdrant). Engineered the system to process PDFs and documents entirely on-device (no cloud), combining document understanding with web search fallback. Delivered an intuitive Streamlit UI and robust RAG pipeline, empowering users to query sensitive data securely while maintaining full data ownership.

---

## Education

**Bachelor of Technology in Artificial Intelligence & Machine Learning** - Poornima University, Jaipur (2025 - 2029)
- Tech Coordinator and Community Manager for AI club; led workshops on machine learning and coding.
- Relevant Coursework: Data Structures and Algorithms, Neural Networks, Computer Vision, Statistical Learning, Natural Language Processing.

---

## Certifications

- **Anthropic Claude Code Certification** - Claude AI (Generative AI, 2026)
- **JPMorgan Chase Virtual Experience (Data Analytics)** - JPMorgan Chase (2026)
- **Deloitte Virtual Experience (Client Management)** - Deloitte (2026)
- **Red Bull Off-Premise Sales Simulation** - Red Bull (2026)
- **TensorFlow Developer Certification** - Google / DeepLearning.AI
- **GitHub Foundations & Advanced Engineering** - GitHub Profile Verification
- **IBM Generative AI Essentials** - IBM Skills Network
- **Kaggle Advanced Machine Learning** - Kaggle Data Science Academy

---

## Honors and Achievements

- **Google Gemini Student Ambassador (2026):** Selected among top candidates to promote cutting-edge AI technology at Poornima University.
- **Microsoft R&D Hackathon Champion (2x Winner):** Led winning teams to first place in two corporate hackathons (2023, 2024) by developing innovative AI/ML solutions under tight deadlines.
- **Open Source Contributor:** Authored and open-sourced multiple advanced AI projects on GitHub, attracting community interest and collaboration.
- **Virtual Experience Laureate:** Completed business and analytics case studies (Deloitte, Red Bull, JPMorgan) with distinction, showcasing cross-domain problem-solving skills.
`;

const renderInlineMarkdown = (text: string, keyPrefix: string) => {
  const nodes: ReactNode[] = [];
  let i = 0;
  let keyIndex = 0;

  while (i < text.length) {
    if (text[i] === "*" && text[i + 1] === "*") {
      const end = text.indexOf("**", i + 2);
      if (end !== -1) {
        const content = text.slice(i + 2, end);
        nodes.push(
          <strong key={`${keyPrefix}-bold-${keyIndex++}`}>{content}</strong>
        );
        i = end + 2;
        continue;
      }
    }

    if (text[i] === "*") {
      const end = text.indexOf("*", i + 1);
      if (end !== -1) {
        const content = text.slice(i + 1, end);
        nodes.push(
          <em key={`${keyPrefix}-italic-${keyIndex++}`}>{content}</em>
        );
        i = end + 1;
        continue;
      }
    }

    const next = text.indexOf("*", i);
    const sliceEnd = next === -1 ? text.length : next;
    nodes.push(text.slice(i, sliceEnd));
    i = sliceEnd;
  }

  return nodes;
};

const renderMarkdown = (markdown: string) => {
  const lines = markdown.split("\n");
  const nodes: ReactNode[] = [];
  let listItems: string[] = [];
  let paragraphLines: string[] = [];
  let blockIndex = 0;

  const baseText = {
    fontFamily: "Georgia, 'Times New Roman', serif",
    color: "#2C1810",
    lineHeight: 1.8,
  } as const;

  const flushList = () => {
    if (!listItems.length) return;
    const items = listItems;
    listItems = [];

    nodes.push(
      <ul
        key={`list-${blockIndex++}`}
        style={{
          ...baseText,
          fontSize: 13,
          margin: "0 0 12px 18px",
          padding: 0,
        }}
      >
        {items.map((item, itemIndex) => (
          <li key={`list-item-${blockIndex}-${itemIndex}`} style={{ margin: "0 0 6px" }}>
            {renderInlineMarkdown(item, `list-${blockIndex}-${itemIndex}`)}
          </li>
        ))}
      </ul>
    );
  };

  const flushParagraph = () => {
    if (!paragraphLines.length) return;
    const linesToRender = paragraphLines;
    paragraphLines = [];

    nodes.push(
      <p key={`p-${blockIndex++}`} style={{ ...baseText, fontSize: 13, margin: "0 0 12px" }}>
        {linesToRender.map((line, lineIndex) => (
          <span key={`p-line-${blockIndex}-${lineIndex}`}>
            {renderInlineMarkdown(line, `p-${blockIndex}-${lineIndex}`)}
            {lineIndex < linesToRender.length - 1 ? <br /> : null}
          </span>
        ))}
      </p>
    );
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (!trimmed) {
      flushList();
      flushParagraph();
      continue;
    }

    if (/^-{3,}$/.test(trimmed)) {
      flushList();
      flushParagraph();
      nodes.push(
        <hr
          key={`hr-${blockIndex++}`}
          style={{ border: 0, borderTop: "1px solid #8B6914", margin: "16px 0" }}
        />
      );
      continue;
    }

    const headingMatch = /^(#{1,3})\s+(.*)$/.exec(trimmed);
    if (headingMatch) {
      flushList();
      flushParagraph();
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      const headingStyle = {
        ...baseText,
        fontWeight: 700,
        margin: "8px 0 8px",
      } as const;

      if (level === 1) {
        nodes.push(
          <h1 key={`h1-${blockIndex++}`} style={{ ...headingStyle, fontSize: 20, letterSpacing: 0.6 }}>
            {renderInlineMarkdown(text, `h1-${blockIndex}`)}
          </h1>
        );
      } else if (level === 2) {
        nodes.push(
          <h2 key={`h2-${blockIndex++}`} style={{ ...headingStyle, fontSize: 16, letterSpacing: 0.4 }}>
            {renderInlineMarkdown(text, `h2-${blockIndex}`)}
          </h2>
        );
      } else {
        nodes.push(
          <h3 key={`h3-${blockIndex++}`} style={{ ...headingStyle, fontSize: 14 }}>
            {renderInlineMarkdown(text, `h3-${blockIndex}`)}
          </h3>
        );
      }
      continue;
    }

    const listMatch = /^-\s+(.*)$/.exec(trimmed);
    if (listMatch) {
      flushParagraph();
      listItems.push(listMatch[1]);
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushList();
  flushParagraph();

  return nodes;
};

export function Resume() {
  const [showScroll, setShowScroll] = useState(false);
  const [scrollAnimPhase, setScrollAnimPhase] = useState(0);
  const [glitterParticles, setGlitterParticles] = useState<Array<{ id: number; x: number; y: number; size: number; color: string; delay: number }>>([]);

  const [showKnights, setShowKnights] = useState(false);
  const [knightPhase, setKnightPhase] = useState(0);
  const [showExperience, setShowExperience] = useState(false);
  const [knightSparks, setKnightSparks] = useState<Array<{ id: number; x: number; y: number; angle: number }>>([]);

  const [showBroom, setShowBroom] = useState(false);
  const [broomPhase, setBroomPhase] = useState(0);
  const [showCerts, setShowCerts] = useState(false);
  const [broomTrail, setBroomTrail] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const [magicParticles, setMagicParticles] = useState<Array<{ id: number; left: string; top: string; delay: string; char: string }>>([]);
  
  // State tracking active certificate item selected for modal preview
  const [selectedCert, setSelectedCert] = useState<typeof certificationEntries[0] | null>(null);

  useEffect(() => {
    const chars = ["✦", "✧", "★", "☆", "⚡", "✨", "⭐", "💫"];
    const particles = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: Math.random() * 100 + "%",
      top: Math.random() * 100 + "%",
      delay: Math.random() * 8 + "s",
      char: chars[i % chars.length],
    }));
    setMagicParticles(particles);
  }, []);

  const triggerScrollAnimation = useCallback(() => {
    const particles = Array.from({ length: 45 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      color: ["#D4A847", "#FFD700", "#C0A36A", "#FFFFFF", "#9B59B6", "#E8D5A3"][i % 6],
      delay: Math.random() * 1.5,
    }));
    setGlitterParticles(particles);
    setShowScroll(true);
    setScrollAnimPhase(1);
    setTimeout(() => setScrollAnimPhase(2), 800);
    setTimeout(() => setScrollAnimPhase(3), 1600);
  }, []);

  const triggerKnightsAnimation = useCallback(() => {
    setShowKnights(true);
    setKnightPhase(1);
    setTimeout(() => {
      setKnightPhase(2);
      const sparks = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: 50 + (Math.random() - 0.5) * 10,
        y: 45 + (Math.random() - 0.5) * 10,
        angle: Math.random() * 360,
      }));
      setKnightSparks(sparks);
    }, 1200);
    setTimeout(() => setKnightPhase(3), 2000);
    setTimeout(() => {
      setShowKnights(false);
      setKnightPhase(0);
      setKnightSparks([]);
      setShowExperience(true);
    }, 2800);
  }, []);

  const triggerBroomAnimation = useCallback(() => {
    setShowBroom(true);
    setBroomPhase(1);
    const trail: Array<{ id: number; x: number; y: number }> = [];
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      const progress = frame / 60;
      const tx = progress * 110 - 10;
      const ty = 50 + Math.sin(progress * Math.PI * 3) * 25;
      trail.push({ id: frame, x: tx, y: ty });
      if (trail.length > 25) trail.shift();
      setBroomTrail([...trail]);
      if (frame >= 60) {
        clearInterval(interval);
        setBroomPhase(2);
        setTimeout(() => {
          setShowBroom(false);
          setBroomPhase(0);
          setBroomTrail([]);
          setShowCerts(true);
        }, 500);
      }
    }, 33);
  }, []);

  const getBroomPosition = () => {
    if (broomTrail.length === 0) return { x: -10, y: 50 };
    return broomTrail[broomTrail.length - 1];
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #0d0a1a 0%, #1a1035 30%, #0f0c20 60%, #0a0715 100%)", position: "relative", overflow: "hidden" }}>
      <Avatar3D size="md" position="bottom-right" />

      {/* Floating magical particles */}
      {magicParticles.map((p) => (
        <div key={p.id} style={{
          position: "fixed", left: p.left, top: p.top, fontSize: Math.random() * 12 + 8 + "px",
          color: "#D4A847", opacity: 0.4, pointerEvents: "none", zIndex: 1,
          animation: `hpFloat ${6 + Math.random() * 6}s ease-in-out infinite`, animationDelay: p.delay,
        }}>{p.char}</div>
      ))}

      {/* Floating candles hidden on small screens */}
      {[...Array(7)].map((_, i) => (
        <div key={i} className="hidden md:flex" style={{
          position: "fixed", left: (10 + i * 13) + "%", top: (5 + Math.random() * 15) + "%",
          zIndex: 1, pointerEvents: "none", animation: `hpCandleBob ${3 + i * 0.5}s ease-in-out infinite`,
          display: "flex", flexDirection: "column", alignItems: "center",
        }}>
          <div style={{ width: 6, height: 10, borderRadius: "50% 50% 20% 20%", background: "radial-gradient(circle, #FFD700, #FF8C00)", boxShadow: "0 0 12px #FFD700, 0 0 25px #FF8C00", animation: `hpFlicker ${0.1 + Math.random() * 0.2}s ease-in-out infinite alternate` }} />
          <div style={{ width: 4, height: 30, background: "linear-gradient(to bottom, #F5E6C8, #C4A265)", borderRadius: 2 }} />
        </div>
      ))}

      {/* Header / Hogwarts Crest Area */}
      <div style={{ position: "relative", zIndex: 5, textAlign: "center", paddingTop: 80, paddingBottom: 30 }} className="px-4 md:px-0">
        {/* Crest */}
        <div style={{ width: 100, height: 100, margin: "0 auto 20px", position: "relative" }}>
          <div style={{
            width: 100, height: 100, background: "linear-gradient(135deg, #2a1a4a, #1a0a3a)", border: "3px solid #D4A847",
            borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%", display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 30px rgba(212,168,71,0.3), inset 0 0 20px rgba(212,168,71,0.1)",
          }}>
            <span style={{ fontSize: 40 }}>🦁</span>
          </div>
          <div style={{
            position: "absolute", bottom: -8, left: "50%", transform: "translateX(-50%)",
            background: "#D4A847", color: "#1a0a3a", fontSize: 8, fontWeight: 900,
            padding: "2px 12px", borderRadius: 3, letterSpacing: 2, fontFamily: "Bebas Neue, sans-serif",
          }}>HOGWARTS</div>
        </div>

        <h1 style={{
          fontFamily: "Bebas Neue, sans-serif", fontSize: "clamp(40px, 8vw, 80px)", color: "#D4A847",
          letterSpacing: 6, textShadow: "0 0 40px rgba(212,168,71,0.5), 0 4px 15px rgba(0,0,0,0.8)",
          margin: 0, lineHeight: 1,
        }}>THE MAGICAL RESUME</h1>
        <p style={{ color: "#9B8EC4", fontSize: 14, marginTop: 10, fontStyle: "italic", maxWidth: 500, margin: "10px auto 0" }}>
          "It takes a great deal of bravery to stand up to our enemies, but a great deal more to build intelligent systems."
        </p>
        <p style={{ color: "#6B5B8D", fontSize: 11, marginTop: 6 }}>— The Sorting Hat, probably</p>
      </div>

      {/* Three Magical Sections */}
      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 5 }} className="px-4 md:px-6 pb-20">

        {/* SCROLL BUTTON */}
        <div
          onClick={triggerScrollAnimation}
          style={{
            background: "linear-gradient(135deg, #2a1a4a, #1a0a3a)", border: "2px solid #D4A847",
            borderRadius: 16, padding: "40px 30px", textAlign: "center", cursor: "pointer",
            marginBottom: 30, transition: "all 0.4s ease", boxShadow: "0 0 20px rgba(212,168,71,0.1)",
            position: "relative", overflow: "hidden",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 50px rgba(212,168,71,0.3)"; e.currentTarget.style.transform = "scale(1.02)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 0 20px rgba(212,168,71,0.1)"; e.currentTarget.style.transform = "scale(1)"; }}
        >
          <div style={{ fontSize: 60, marginBottom: 12 }}>📜</div>
          <h2 style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: 32, color: "#D4A847", letterSpacing: 4, margin: 0 }}>
            REVEAL THE SACRED SCROLL
          </h2>
          <p style={{ color: "#9B8EC4", fontSize: 13, marginTop: 8 }}>Tap to unveil the magical resume parchment</p>
          <div style={{ position: "absolute", top: 10, right: 15, fontSize: 20, animation: "hpFloat 3s ease-in-out infinite" }}>✨</div>
          <div style={{ position: "absolute", bottom: 10, left: 15, fontSize: 18, animation: "hpFloat 4s ease-in-out infinite 1s" }}>⭐</div>
        </div>

        {/* KNIGHTS BUTTON */}
        <div
          onClick={() => { if (!showKnights && !showExperience) triggerKnightsAnimation(); else if (showExperience) setShowExperience(false); }}
          style={{
            background: "linear-gradient(135deg, #1a1a2e, #16213e)", border: "2px solid #8B6914",
            borderRadius: 16, padding: "40px 30px", textAlign: "center", cursor: "pointer",
            marginBottom: 30, transition: "all 0.4s ease", boxShadow: "0 0 20px rgba(139,105,20,0.1)",
            position: "relative", overflow: "hidden",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 50px rgba(139,105,20,0.3)"; e.currentTarget.style.transform = "scale(1.02)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 0 20px rgba(139,105,20,0.1)"; e.currentTarget.style.transform = "scale(1)"; }}
        >
          <div style={{ fontSize: 60, marginBottom: 12 }}>⚔️</div>
          <h2 style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: "clamp(22px, 5vw, 32px)", color: "#D4A847", letterSpacing: 4, margin: 0 }}>
            SUMMON THE KNIGHTS
          </h2>
          <p style={{ color: "#9B8EC4", fontSize: 13, marginTop: 8 }}>
            {showExperience ? "Tap to close • Experience revealed" : "Tap to witness the sword clash and reveal Experience"}
          </p>
          <div style={{ position: "absolute", top: 10, left: 15, fontSize: 20, animation: "hpFloat 3.5s ease-in-out infinite 0.5s" }}>🗡️</div>
          <div style={{ position: "absolute", top: 10, right: 15, fontSize: 20, animation: "hpFloat 3.5s ease-in-out infinite" }}>🛡️</div>
        </div>

        {/* Experience Content */}
        {showExperience && (
          <div style={{ animation: "hpFadeSlideIn 0.8s ease-out", marginBottom: 30 }}>
            {experienceEntries.map((exp, i) => (
              <div key={i} style={{
                background: "linear-gradient(135deg, #1e1533, #15102a)", border: "1px solid #D4A84740",
                borderRadius: 12, padding: "16px 14px", marginBottom: 16, position: "relative",
                borderLeft: "4px solid #D4A847", animation: `hpFadeSlideIn 0.6s ease-out ${i * 0.15}s both`,
              }}>
                <div style={{ position: "absolute", top: 12, right: 12 }}>
                  <span style={{ background: "#D4A84720", color: "#D4A847", fontSize: 10, padding: "3px 8px", borderRadius: 20, border: "1px solid #D4A84740" }}>{exp.period}</span>
                </div>
                <h3 style={{ color: "#D4A847", fontFamily: "Bebas Neue, sans-serif", fontSize: "clamp(16px, 3.5vw, 22px)", letterSpacing: 2, margin: "0 0 4px", paddingRight: 80 }}>{exp.title}</h3>
                <p style={{ color: "#9B8EC4", fontSize: 13, margin: "0 0 10px", fontStyle: "italic" }}>{exp.org}</p>
                <p style={{ color: "#8B7FB0", fontSize: 13, margin: 0, lineHeight: 1.6 }}>{exp.desc}</p>
                <div style={{ position: "absolute", bottom: 8, right: 12, fontSize: 14, opacity: 0.3 }}>🏰</div>
              </div>
            ))}
          </div>
        )}

        {/* BROOM BUTTON */}
        <div
          onClick={() => { if (!showBroom && !showCerts) triggerBroomAnimation(); else if (showCerts) setShowCerts(false); }}
          style={{
            background: "linear-gradient(135deg, #1a0a2e, #200a3a)", border: "2px solid #9B59B6",
            borderRadius: 16, padding: "40px 30px", textAlign: "center", cursor: "pointer",
            marginBottom: 30, transition: "all 0.4s ease", boxShadow: "0 0 20px rgba(155,89,182,0.1)",
            position: "relative", overflow: "hidden",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 50px rgba(155,89,182,0.3)"; e.currentTarget.style.transform = "scale(1.02)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 0 20px rgba(155,89,182,0.1)"; e.currentTarget.style.transform = "scale(1)"; }}
        >
          <div style={{ fontSize: 60, marginBottom: 12 }}>🧹</div>
          <h2 style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: "clamp(22px, 5vw, 32px)", color: "#C880E8", letterSpacing: 4, margin: 0 }}>
            MOUNT THE BROOMSTICK
          </h2>
          <p style={{ color: "#9B8EC4", fontSize: 13, marginTop: 8 }}>
            {showCerts ? "Tap to close • Certifications revealed" : "Tap to ride the broom and unlock Certifications"}
          </p>
          <div style={{ position: "absolute", bottom: 10, right: 15, fontSize: 18, animation: "hpFloat 2.5s ease-in-out infinite" }}>💨</div>
        </div>

        {/* =========================================================================
        🏰 HOGWARTS LEGACY STYLE CERTIFICATION GRID
        ========================================================================= */}
        {showCerts && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, animation: "hpFadeSlideIn 0.8s ease-out", marginBottom: 30 }}>
            {certificationEntries.map((cert, i) => (
              <div key={i} 
                onClick={() => setSelectedCert(cert)}
                style={{
                  background: "linear-gradient(135deg, #0d0c12 0%, #15141b 100%)", 
                  border: "1px solid #9c834a40",
                  borderTop: "2px solid #9c834a60", 
                  borderRadius: "4px", 
                  padding: "24px 20px", 
                  position: "relative", 
                  overflow: "hidden",
                  boxShadow: "inset 0 0 15px rgba(0,0,0,0.6), 0 4px 10px rgba(0,0,0,0.4)",
                  animation: `hpFadeSlideIn 0.5s ease-out ${i * 0.1}s both`, 
                  cursor: "pointer",
                  transition: "all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)",
                }}
                onMouseEnter={(e) => { 
                  e.currentTarget.style.borderColor = "#9c834a"; 
                  e.currentTarget.style.transform = "translateY(-4px) scale(1.01)"; 
                  e.currentTarget.style.boxShadow = "inset 0 0 10px rgba(156,131,74,0.2), 0 0 25px rgba(156,131,74,0.25), 0 10px 20px rgba(0,0,0,0.6)"; 
                }}
                onMouseLeave={(e) => { 
                  e.currentTarget.style.borderColor = "#9c834a40"; 
                  e.currentTarget.style.transform = "translateY(0) scale(1)"; 
                  e.currentTarget.style.boxShadow = "inset 0 0 15px rgba(0,0,0,0.6), 0 4px 10px rgba(0,0,0,0.4)"; 
                }}
              >
                <div style={{ 
                  fontSize: 28, 
                  marginBottom: 14, 
                  filter: "drop-shadow(0 0 8px rgba(156,131,74,0.5))",
                  background: "rgba(156,131,74,0.05)",
                  width: "45px", height: "45px", display: "flex", alignItems: "center", justifyContent: "center",
                  borderRadius: "4px", border: "1px solid #9c834a20"
                }}>
                  {cert.icon}
                </div>

                <h4 style={{ 
                  color: "#e4d0a1", 
                  fontFamily: "Bebas Neue, sans-serif", 
                  fontSize: 17, 
                  letterSpacing: 1.5, 
                  margin: "0 0 8px",
                  textShadow: "0 2px 4px rgba(0,0,0,0.5)"
                }}>
                  {cert.name}
                </h4>

                <p style={{ color: "#878492", fontSize: 12, margin: 0, fontFamily: "Georgia, serif", fontStyle: "italic" }}>
                  {cert.org}
                </p>

                <div style={{ position: "absolute", top: 12, right: 12 }}>
                  <span style={{ 
                    fontSize: 9, 
                    color: "#9c834a", 
                    letterSpacing: 1,
                    border: "1px solid #9c834a50", 
                    padding: "2px 6px", 
                    background: "rgba(0,0,0,0.4)",
                    fontFamily: "Bebas Neue, sans-serif" 
                  }}>
                    VERIFIED ✦
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Download Button */}
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button
            style={{
              background: "linear-gradient(135deg, #D4A847, #8B6914)", color: "#1a0a3a", border: "none",
              padding: "16px 40px", borderRadius: 50, fontFamily: "Bebas Neue, sans-serif",
              fontSize: 18, letterSpacing: 3, cursor: "pointer", transition: "all 0.3s ease",
              boxShadow: "0 0 30px rgba(212,168,71,0.3)",
            }}
            onClick={() => triggerScrollAnimation()}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.08)"; e.currentTarget.style.boxShadow = "0 0 60px rgba(212,168,71,0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 0 30px rgba(212,168,71,0.3)"; }}
          >
            🪄 SUMMON RESUME SCROLL
          </button>
        </div>

        <p style={{ textAlign: "center", color: "#6B5B8D", fontSize: 12, marginTop: 30, fontStyle: "italic" }}>
          ⚡ Platform 9¾ — Where Muggle Technology Meets Wizarding Innovation ⚡
        </p>
      </div>

      {/* Scroll animation overlay */}
      {showScroll && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
          background: scrollAnimPhase >= 2 ? "rgba(10,7,21,0.95)" : "rgba(10,7,21,0.7)",
          transition: "background 0.8s ease",
        }}>
          {/* Glitter particles */}
          {glitterParticles.map((p) => (
            <div key={p.id} style={{
              position: "absolute", left: p.x + "%", top: p.y + "%", width: p.size, height: p.size,
              borderRadius: "50%", background: p.color, pointerEvents: "none",
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              animation: `hpGlitter 2.5s ease-out ${p.delay}s both`,
            }} />
          ))}

          {/* Golden flash */}
          {scrollAnimPhase === 2 && (
            <div style={{
              position: "absolute", inset: 0, background: "radial-gradient(circle, rgba(212,168,71,0.4) 0%, transparent 70%)",
              animation: "hpGoldenFlash 1s ease-out both", pointerEvents: "none",
            }} />
          )}

          {/* The Scroll */}
          {scrollAnimPhase >= 2 && (
            <div style={{
              width: "90%", maxWidth: 700, maxHeight: "80vh", overflowY: "auto",
              background: "linear-gradient(to bottom, #F5E6C8, #E8D5A3, #D4C089)", borderRadius: 12,
              padding: "30px 16px", position: "relative",
              border: "3px solid #8B6914", boxShadow: "0 0 80px rgba(212,168,71,0.4), inset 0 0 40px rgba(139,105,20,0.1)",
              animation: scrollAnimPhase === 3 ? "hpScrollUnroll 0.8s ease-out both" : "hpScrollAppear 0.5s ease-out both",
            }}>
              {/* Close button */}
              <div
                onClick={(e) => { e.stopPropagation(); setShowScroll(false); setScrollAnimPhase(0); setGlitterParticles([]); }}
                style={{
                  position: "absolute", top: 12, right: 16, width: 32, height: 32, borderRadius: "50%",
                  background: "#8B691440", display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", color: "#8B6914", fontSize: 18, fontWeight: "bold", transition: "all 0.3s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#8B691480"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#8B691440"; }}
              >✕</div>

              {/* Wax seal */}
              <div style={{
                position: "absolute", top: -20, left: "50%", transform: "translateX(-50%)",
                width: 40, height: 40, borderRadius: "50%", background: "radial-gradient(circle, #C0392B, #8B0000)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                boxShadow: "0 4px 15px rgba(139,0,0,0.5)", border: "2px solid #E74C3C",
              }}>🦁</div>

              {/* Ornate border */}
              <div style={{ border: "2px solid #8B691450", borderRadius: 8, padding: 30, position: "relative" }}>
                <div style={{ position: "absolute", top: -6, left: 20, background: "#E8D5A3", padding: "0 8px", fontSize: 10, color: "#8B6914", letterSpacing: 3, fontFamily: "Bebas Neue, sans-serif" }}>OFFICIAL DOCUMENT</div>

                <div style={{ wordBreak: "break-word" }}>{renderMarkdown(scrollResumeText)}</div>
              </div>

              {/* Quill decoration */}
              <div style={{ textAlign: "center", marginTop: 20, fontSize: 30 }}>🪶</div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
      📜 HOGWARTS LEGACY ANCIENT PEDESTAL UNROLLING VIEW OVERLAY
      ========================================================================= */}
      {selectedCert && (
        <div 
          style={{
            position: "fixed", inset: 0, zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(6, 5, 8, 0.97)", 
            backdropFilter: "blur(6px)", padding: 20
          }} 
          onClick={() => setSelectedCert(null)}
        >
          <div 
            style={{
              width: "95%", maxWidth: 720, 
              background: "linear-gradient(to bottom, #121118 0%, #1a1923 100%)", 
              borderRadius: 6, 
              padding: "28px 20px", 
              position: "relative", 
              border: "2px solid #5a4b2a", 
              boxShadow: "0 0 60px rgba(0,0,0,0.9), inset 0 0 30px rgba(0,0,0,0.8), 0 0 40px rgba(156,131,74,0.15)",
              animation: "hpScrollUnroll 0.5s cubic-bezier(0.19, 1, 0.22, 1) both",
            }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div
              onClick={() => setSelectedCert(null)}
              style={{
                position: "absolute", top: 14, right: 18, width: 30, height: 30,
                border: "1px solid #9c834a40", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", color: "#9c834a", fontSize: 14, transition: "all 0.3s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#9c834a"; e.currentTarget.style.color = "#0a0a0f"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#0a0a0f"; e.currentTarget.style.color = "#9c834a"; }}
            >✕</div>

            <div style={{ position: "absolute", top: 8, left: 8, color: "#9c834a40", fontSize: 12, pointerEvents: "none" }}>✦</div>
            <div style={{ position: "absolute", top: 8, right: 8, color: "#9c834a40", fontSize: 12, pointerEvents: "none" }}>✦</div>
            <div style={{ position: "absolute", bottom: 8, left: 8, color: "#9c834a40", fontSize: 12, pointerEvents: "none" }}>✦</div>
            <div style={{ position: "absolute", bottom: 8, right: 8, color: "#9c834a40", fontSize: 12, pointerEvents: "none" }}>✦</div>

            <div style={{ 
              background: "linear-gradient(to bottom, #f3e2ba, #dfcb9c)", 
              border: "1px solid #9c834a", 
              padding: "24px 20px", 
              position: "relative",
              boxShadow: "inset 0 0 20px rgba(139,105,20,0.2)"
            }}>
              
              <div style={{ fontSize: 24, marginBottom: 4, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.15))" }}>
                {selectedCert.icon}
              </div>
              
              <h3 style={{ 
                fontFamily: "Bebas Neue, sans-serif", 
                fontSize: 24, 
                color: "#3d3118", 
                margin: "0 0 2px", 
                letterSpacing: 2,
                textShadow: "0 1px 1px rgba(255,255,255,0.5)"
              }}>
                {selectedCert.name}
              </h3>
              
              <p style={{ color: "#6e5930", fontSize: 13, fontFamily: "Georgia, serif", fontStyle: "italic", margin: "0 0 20px" }}>
                {selectedCert.org}
              </p>
              
              <div style={{ 
                position: "relative",
                overflow: "hidden", 
                background: "#050407", 
                padding: "6px",
                border: "2px solid #2e2616", 
                boxShadow: "0 20px 40px rgba(0,0,0,0.7), 0 0 50px rgba(156,131,74,0.15)" 
              }}>
                <img 
                  src={selectedCert.image} 
                  alt={selectedCert.name} 
                  style={{ 
                    width: "100%", 
                    height: "auto", 
                    display: "block",
                    filter: "contrast(1.02) brightness(0.98)" 
                  }} 
                />
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Knights animation overlay */}
      {showKnights && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
          background: "rgba(10,7,21,0.9)", pointerEvents: "none",
        }}>
          {/* Left Knight */}
          <div style={{
            position: "absolute", fontSize: 100,
            left: knightPhase >= 2 ? "38%" : "-15%",
            top: "35%", transition: "left 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
            transform: "scaleX(1)",
            filter: knightPhase >= 2 ? "drop-shadow(0 0 30px #D4A847)" : "none",
          }}>🤺</div>

          {/* Right Knight */}
          <div style={{
            position: "absolute", fontSize: 100,
            right: knightPhase >= 2 ? "38%" : "-15%",
            top: "35%", transition: "right 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
            transform: "scaleX(-1)",
            filter: knightPhase >= 2 ? "drop-shadow(0 0 30px #D4A847)" : "none",
          }}>🤺</div>

          {/* Clash flash */}
          {knightPhase >= 2 && (
            <div style={{
              position: "absolute", left: "50%", top: "40%", transform: "translate(-50%, -50%)",
              width: 200, height: 200, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,215,0,0.8) 0%, rgba(212,168,71,0.4) 40%, transparent 70%)",
              animation: "hpClashFlash 0.8s ease-out both",
            }} />
          )}

          {/* Sparks */}
          {knightSparks.map((s) => (
            <div key={s.id} style={{
              position: "absolute", left: s.x + "%", top: s.y + "%",
              width: 4, height: 4, borderRadius: "50%",
              background: s.id % 2 === 0 ? "#FFD700" : "#FF8C00",
              boxShadow: `0 0 8px ${s.id % 2 === 0 ? "#FFD700" : "#FF8C00"}`,
              animation: `hpSparkFly 0.8s ease-out both`,
              transform: `rotate(${s.angle}deg) translateX(${30 + Math.random() * 80}px)`,
            }} />
          ))}

          {/* CLASH text */}
          {knightPhase >= 2 && (
            <div style={{
              position: "absolute", left: "50%", top: "58%", transform: "translateX(-50%)",
              fontFamily: "Bebas Neue, sans-serif", fontSize: 50, color: "#FFD700",
              letterSpacing: 10, textShadow: "0 0 40px #FFD700, 0 0 80px #D4A847",
              animation: "hpClashText 0.5s ease-out both",
            }}>⚔️ CLASH! ⚔️</div>
          )}
        </div>
      )}

      {/* Broomstick animation overlay */}

      
      {showBroom && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 1000, background: "rgba(10,7,21,0.85)", pointerEvents: "none",
        }}>
          {/* Broom trail sparkles */}
          {broomTrail.map((t) => (
            <div key={t.id} style={{
              position: "absolute", left: t.x + "%", top: t.y + "%",
              fontSize: Math.random() > 0.5 ? 14 : 10,
              opacity: 0.8, animation: "hpTrailFade 1s ease-out both", pointerEvents: "none",
            }}>{t.id % 3 === 0 ? "✨" : t.id % 3 === 1 ? "⭐" : "💫"}</div>
          ))}

          {/* The Broomstick */}
          {broomPhase === 1 && (
            <div style={{
              position: "absolute",
              left: getBroomPosition().x + "%",
              top: getBroomPosition().y + "%",
              fontSize: 70, transform: "rotate(-20deg)",
              filter: "drop-shadow(0 0 20px rgba(212,168,71,0.6))",
              transition: "left 0.03s linear, top 0.03s linear",
            }}>🧹</div>
          )}

          {/* Whoosh text */}
          {broomPhase === 1 && (
            <div style={{
              position: "absolute", left: "50%", top: "20%", transform: "translateX(-50%)",
              fontFamily: "Bebas Neue, sans-serif", fontSize: 40, color: "#C880E8",
              letterSpacing: 8, textShadow: "0 0 30px #9B59B6",
              animation: "hpFloat 1s ease-in-out infinite",
            }}>🧹 WHOOOOSH! 💨</div>
          )}
        </div>
      )}
    </div>
  );
}