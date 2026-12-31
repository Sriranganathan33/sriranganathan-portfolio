import {
  Bot,
  CreditCard,
  Database,
  FlaskConical,
  KeyRound,
  Layers,
  Network,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

export function ToolBrandIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M21.62 11.11 12.89 2.38a1.3 1.3 0 0 0-1.84 0L9.23 4.2l2.31 2.31a1.54 1.54 0 0 1 1.95 1.97l2.22 2.22a1.54 1.54 0 1 1-.92.9l-2.07-2.07v5.45a1.55 1.55 0 1 1-1.27-.04V9.4a1.54 1.54 0 0 1-.84-2.02L8.33 5.1 2.38 11.05a1.3 1.3 0 0 0 0 1.84l8.73 8.73a1.3 1.3 0 0 0 1.84 0l8.67-8.67a1.3 1.3 0 0 0 0-1.84Z"
            fill="#F05032"
          />
        </svg>
      );
    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 3 22 20H2L12 3Z" />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M13.5 7.5h2.2v2.2h-2.2V7.5Zm-3 0h2.2v2.2h-2.2V7.5Zm-3 0h2.2v2.2H7.5V7.5Zm3-3h2.2v2.2h-2.2V4.5Zm3 0h2.2v2.2h-2.2V4.5Zm-6 6h2.2v2.2H7.5v-2.2Zm3 0h2.2v2.2h-2.2v-2.2Zm3 0h2.2v2.2h-2.2v-2.2Zm6.8 1.2c-.5-.3-1.6-.4-2.4-.2-.1-.8-.6-1.5-1.3-2l-.3-.2-.2.3c-.4.6-.5 1.5-.3 2.2-.3.2-.8.4-1.4.4H2.7c-.2 1.8.3 3.7 1.4 5.1 1.2 1.5 3 2.3 5.5 2.3 4.8 0 8.5-2.2 10.3-6.2.8 0 2.4 0 3.2-1.4.1-.1.2-.4.3-.6l-.1-.1-.2-.1Z"
            fill="#2496ED"
          />
        </svg>
      );
    case "AWS":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M6.8 13.6 5.2 9h1.4l.9 3.1L8.5 9h1.2l1 3.1L11.6 9H13l-1.6 4.6h-1.3l-.9-2.9-.9 2.9H6.8Zm8.4.1c-.8 0-1.5-.2-2-.6l.5-.9c.4.3.9.5 1.5.5.6 0 .9-.2.9-.5 0-.3-.3-.4-1-.6-1-.3-1.6-.7-1.6-1.5 0-.9.8-1.5 1.9-1.5.7 0 1.3.2 1.8.5l-.5.9c-.4-.2-.8-.4-1.3-.4-.5 0-.8.2-.8.5 0 .3.3.4 1 .6 1 .3 1.6.7 1.6 1.5 0 .9-.8 1.6-2 1.6Z"
            fill="#F8FAFC"
          />
          <path
            d="M4 16.2c4.4 2.8 10.9 2.8 15.6.2.4-.2.8.2.5.6-2.4 2.4-6.1 3.4-9.8 3.1-2.8-.2-5.3-1.3-7-2.9-.3-.3.1-1.2.7-1Z"
            fill="#FF9900"
          />
          <path d="M18.6 15.5c1.1-.1 2.2.1 2.5.4.3.4 0 1.5-.6 2.5-.2.3-.5.2-.4-.1.3-.8.4-1.6.2-1.9-.2-.2-1-.3-1.7-.2-.3 0-.4-.6 0-.7Z" fill="#FF9900" />
        </svg>
      );
    case "Claude":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"
            stroke="#D97757"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Cursor":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2 20.66 7v10L12 22 3.34 17V7L12 2Z"
            stroke="#38BDF8"
            strokeWidth="1.8"
            fill="#0F172A"
          />
          <path d="M12 2v10l8.66-5M12 12l-8.66-5M12 12v10" stroke="#94A3B8" strokeWidth="1.4" />
        </svg>
      );
    case "Antigravity":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3 4 20h3.5l1.8-4h5.4l1.8 4H20L12 3Zm-1.5 10L12 8.8 13.5 13h-3Z"
            fill="#38BDF8"
          />
          <circle cx="12" cy="5.5" r="1.4" fill="#A78BFA" />
        </svg>
      );
    case "Instabox":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5 20.5 7.2v9.6L12 21.5 3.5 16.8V7.2L12 2.5Z"
            stroke="#2DD4BF"
            strokeWidth="1.8"
            fill="#06202A"
          />
          <path d="M12 12 20.5 7.2M12 12 3.5 7.2M12 12v9.5" stroke="#2DD4BF" strokeWidth="1.6" />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 3c-3.1 0-2.9 1.3-2.9 1.3v1.4h3v.5H7.8S5 5.9 5 9.1s2.4 3.1 2.4 3.1h1.4v-1.5s-.1-2.4 2.4-2.4h3.9s2.2 0 2.2-2.1V4.6S17.6 3 11.9 3Zm-1.6 1.1a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21c3.1 0 2.9-1.3 2.9-1.3v-1.4h-3v-.5h4.2s2.8.3 2.8-2.9-2.4-3.1-2.4-3.1h-1.4v1.5s.1 2.4-2.4 2.4H8.9s-2.2 0-2.2 2.1v1.6S6.4 21 12.1 21Zm1.6-1.1a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "PHP":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6" fill="#777BB4" />
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fontSize="6.8"
            fontWeight="bold"
            fill="#fff"
            fontFamily="monospace"
          >
            PHP
          </text>
        </svg>
      );
    case "Django":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#092E20" />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fontSize="9"
            fontWeight="bold"
            fill="#44B78B"
            fontFamily="monospace"
          >
            dj
          </text>
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z" fill="#339933" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fontSize="6.5"
            fontWeight="bold"
            fill="#fff"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case "React":
    case "React Native":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <text x="15.5" y="18" textAnchor="end" fontSize="8.5" fontWeight="bold" fill="#000" fontFamily="sans-serif">
            JS
          </text>
        </svg>
      );
    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" fill="#E34F26" />
          <path d="M12 5v14l5-1.5L18 5h-6Z" fill="#EF652A" />
        </svg>
      );
    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" fill="#1572B6" />
          <path d="M12 5v14l5-1.5L18 5h-6Z" fill="#33A9DC" />
        </svg>
      );
    case "SQL":
    case "Database Design":
    case "Query Optimization":
      return <Database className={`${className} text-cyan-400`} />;
    case "REST APIs":
    case "API Integration":
      return <Network className={`${className} text-teal-400`} />;
    case "Authentication":
    case "Google Authentication":
      return <KeyRound className={`${className} text-amber-300`} />;
    case "Role-Based Access Control":
      return <ShieldCheck className={`${className} text-violet-400`} />;
    case "Payment Gateway Integration":
      return <CreditCard className={`${className} text-emerald-400`} />;
    case "AI Integration":
    case "LLM Applications":
    case "RAG":
      return <Sparkles className={`${className} text-cyan-300`} />;
    case "AI Agents":
      return <Bot className={`${className} text-violet-300`} />;
    case "Model Context Protocol (MCP)":
      return <Layers className={`${className} text-blue-400`} />;
    case "Automation Testing":
    case "Application Testing":
      return <FlaskConical className={`${className} text-teal-400`} />;
    default:
      return <Workflow className={`${className} text-teal-300`} />;
  }
}
