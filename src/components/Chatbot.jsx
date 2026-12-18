import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const FACTS = {
  name: 'Pavithra Sunilkumar',
  role: 'Final-year B.Tech CSE (AI & Data Science) student at MIT World Peace University (MIT-WPU)',
  cgpa: '8.07 CGPA, currently in her 7th semester',
  location: 'Pune, India',
  status: 'Open to opportunities in AI, Data Analytics, Data Engineering, Machine Learning, and Full-Stack Development',
  email: 'pavithrasunilk68@gmail.com',
  github: 'https://github.com/pavithrasunilkumar',
  linkedin: 'https://www.linkedin.com/in/pavithra-sunilkumar68/',
};

const INTENTS = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'yo', 'sup', 'greetings'],
    reply: `Hey there! 👋 I'm Pavithra's site assistant. Ask me about her projects, skills, education, or say something like "take me to projects" and I'll get you there.`,
  },
  {
    id: 'about',
    keywords: ['who', 'about', 'background', 'bio', 'introduce', 'yourself', 'tell me about her'],
    reply: `${FACTS.name} is a ${FACTS.role}, with a curiosity-driven approach to building AI-first, data-grounded products, from swipe-based job discovery to AI interview coaching. Want to see her journey or her projects?`,
    nav: 'journey',
  },
  {
    id: 'education',
    keywords: ['education', 'degree', 'college', 'university', 'cgpa', 'gpa', 'academic', 'mit-wpu', 'mitwpu', 'school'],
    reply: `She's a ${FACTS.role}, with a ${FACTS.cgpa}. Her coursework spans machine learning, deep learning, data engineering, and full-stack development.`,
    nav: 'education',
  },
  {
    id: 'certifications',
    keywords: ['certification', 'certifications', 'certificate', 'certificates', 'courses', 'credentials'],
    reply: `She holds 12+ certifications, including Software Engineering & Product Management (Infosys Springboard), job simulations with JPMorgan Chase and Deloitte Australia (via Forage), Wipro-certified AI & Data Science training, and Google Data Analytics.`,
    nav: 'education',
  },
  {
    id: 'projects_all',
    keywords: ['projects', 'work', 'built', 'portfolio', 'apps', 'products', 'made'],
    reply: `She's shipped 20+ projects. The four flagship ones are InHire (AI job discovery), IntriVue (AI interview coach), PathAegis (pothole-detection AI), and FinFlow (agentic AI CFO). Want me to take you to the full list?`,
    navProjectsPage: true,
  },
  { id: 'project_inhire', keywords: ['inhire'], reply: `InHire is a swipe-based AI job discovery platform with behavioural recommendation models and NLP-based resume-to-job matching, powered by RAG and Agentic AI.`, navDetail: 'inhire' },
  { id: 'project_intrivue', keywords: ['intrivue', 'interview coach', 'interview prep'], reply: `IntriVue is an LLM-powered mock interview platform that analyses responses with NLP and gives actionable feedback.`, navDetail: 'intrivue' },
  { id: 'project_pathaegis', keywords: ['pathaegis', 'pothole'], reply: `PathAegis is a real-time pothole detection system using YOLOv8 over a webcam feed, with geo-tagged logging and a live map dashboard.`, navDetail: 'pathaegis' },
  { id: 'project_finflow', keywords: ['finflow', 'cfo'], reply: `FinFlow is an autonomous AI CFO platform for financial reasoning, forecasting, and workflow automation.`, navDetail: 'finflow' },
  {
    id: 'skills',
    keywords: ['skills', 'skill', 'tech', 'stack', 'technologies', 'tools', 'languages', 'programming', 'expertise'],
    reply: `Her toolkit spans AI (Generative AI, RAG, LangChain), Machine Learning (PyTorch, Scikit-learn, Computer Vision), Data Engineering & Analytics (SQL, Power BI, Tableau), Full-Stack Development (React, Node.js, MongoDB), plus Python, JavaScript/TypeScript, and solid Software Engineering fundamentals.`,
    nav: 'skills',
  },
  {
    id: 'blog',
    keywords: ['blog', 'article', 'articles', 'post', 'posts', 'write', 'writing'],
    reply: `She's written about designing AI systems people actually trust, and what building an AI interview coach taught her about NLP.`,
    nav: 'blog',
  },
  { id: 'location', keywords: ['where', 'location', 'based', 'live', 'city', 'country'], reply: `She's based in ${FACTS.location}, home to MIT-WPU.` },
  {
    id: 'availability',
    keywords: ['available', 'availability', 'hire', 'hiring', 'opportunities', 'job', 'internship', 'open to work', 'freelance'],
    reply: `Yes, ${FACTS.status}. The best way to reach her is via email or by booking a meeting directly.`,
    nav: 'connect',
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'reach', 'linkedin', 'github', 'connect', 'get in touch', 'talk'],
    reply: `You can reach her at <a href="mailto:${FACTS.email}">${FACTS.email}</a>, on <a href="${FACTS.linkedin}" target="_blank" rel="noopener">LinkedIn</a>, or <a href="${FACTS.github}" target="_blank" rel="noopener">GitHub</a>. You can also book a meeting directly.`,
    nav: 'connect',
  },
  { id: 'meeting', keywords: ['meeting', 'book', 'call', 'schedule', 'calendar'], reply: `You can book time directly on her calendar, I'll open the Connect section where the button lives.`, nav: 'connect' },
  { id: 'resume', keywords: ['resume', 'cv'], reply: `There isn't a downloadable resume linked here yet, but everything on this site covers the same ground. Email is the fastest way to reach her for anything more specific.`, nav: 'connect' },
  { id: 'nav_home', keywords: ['home', 'top', 'start', 'beginning'], reply: `Heading to the top of the page.`, nav: 'home' },
  { id: 'thanks', keywords: ['thanks', 'thank you', 'thx', 'appreciate', 'cool', 'nice', 'great'], reply: `You're welcome! Anything else you'd like to know?` },
  { id: 'bye', keywords: ['bye', 'goodbye', 'see you', 'later'], reply: `Thanks for stopping by! Feel free to reach out to Pavithra directly if you'd like to connect.` },
];

const FALLBACK = `I'm not totally sure about that one, try asking about her projects, skills, education, or how to get in touch. You can also email her directly at <a href="mailto:${FACTS.email}">${FACTS.email}</a>.`;

function matchIntent(text) {
  const lower = text.toLowerCase();
  let best = null;
  let bestScore = 0;
  INTENTS.forEach((intent) => {
    let score = 0;
    intent.keywords.forEach((kw) => {
      if (lower.includes(kw)) score += kw.split(' ').length;
    });
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  });
  return bestScore > 0 ? best : null;
}

const SUGGESTIONS = ['What has she built?', 'What are her skills?', 'How do I contact her?'];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hi! I'm here to answer questions about Pavithra, her projects, skills, education, or help you get around the site. What would you like to know?" },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, typing]);

  const goToSection = (id) => {
    if (id === 'home') {
      if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
      else navigate('/');
      return;
    }
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate(`/#${id}`);
    }
  };

  const handleQuery = (text) => {
    setMessages((m) => [...m, { sender: 'user', text }]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      const intent = matchIntent(text);
      if (intent) {
        setMessages((m) => [...m, { sender: 'bot', text: intent.reply }]);
        if (intent.navProjectsPage) {
          setTimeout(() => navigate('/projects'), 900);
        } else if (intent.navDetail) {
          setTimeout(() => navigate(`/projects/${intent.navDetail}`), 900);
        } else if (intent.nav) {
          setTimeout(() => goToSection(intent.nav), 900);
        }
      } else {
        setMessages((m) => [...m, { sender: 'bot', text: FALLBACK }]);
      }
    }, 450 + Math.random() * 350);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    handleQuery(text);
  };

  return (
    <>
      <button className="chat-fab" id="chatFab" aria-label="Open chat assistant" onClick={() => setOpen((v) => !v)}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="8" width="16" height="12" rx="4" />
          <path d="M12 8V4.5" />
          <circle cx="12" cy="3.5" r="1.2" />
          <path d="M2 13v3M22 13v3" />
          <circle cx="9" cy="13.5" r="1" fill="currentColor" />
          <circle cx="15" cy="13.5" r="1" fill="currentColor" />
          <path d="M9.5 17h5" />
        </svg>
        <span className="chat-fab-dot"></span>
      </button>

      <div className={`chat-panel ${open ? 'open' : ''}`} id="chatPanel">
        <div className="chat-header">
          <div className="chat-header-left">
            <img className="chat-avatar" src="/assets/pavithra-cutout.webp" alt="" />
            <div>
              <strong>Ask about Pavithra</strong>
              <span className="chat-status">Online</span>
            </div>
          </div>
          <button aria-label="Close chat" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>

        <div className="chat-body" ref={bodyRef}>
          {messages.map((m, i) => (
            <div className={`chat-msg ${m.sender}`} key={i} dangerouslySetInnerHTML={{ __html: m.text }} />
          ))}
          {typing && (
            <div className="chat-msg-typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}
        </div>

        <div className="chat-suggestions">
          {SUGGESTIONS.map((s) => (
            <button type="button" className="chat-chip" key={s} onClick={() => handleQuery(s)}>
              {s}
            </button>
          ))}
        </div>

        <form className="chat-input-row" onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="Ask a question..."
            autoComplete="off"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" aria-label="Send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13" />
              <path d="M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
