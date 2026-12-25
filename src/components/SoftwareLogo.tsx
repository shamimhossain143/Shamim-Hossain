import React from 'react';
import { ToolItem } from '../types';

interface SoftwareLogoProps {
  type: ToolItem['logoType'];
  className?: string;
  size?: number;
}

export const SoftwareLogo: React.FC<SoftwareLogoProps> = ({ type, className = '', size = 36 }) => {
  switch (type) {
    case 'premiere':
      // Adobe Premiere Pro (Pr) Official Style: Deep Purple/Indigo with Pr
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-purple-400/30 flex-shrink-0 transition-transform ${className}`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full rounded-xl overflow-hidden shadow-inner">
            <rect width="100" height="100" rx="20" fill="#00005B" />
            <rect width="100" height="100" rx="20" fill="url(#pr-gradient)" opacity="0.3" />
            <defs>
              <linearGradient id="pr-gradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="#9999FF" />
                <stop offset="1" stopColor="#00005B" />
              </linearGradient>
            </defs>
            <text
              x="50%"
              y="56%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#9999FF"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="48"
              fontWeight="900"
              letterSpacing="-2"
            >
              Pr
            </text>
          </svg>
        </div>
      );

    case 'aftereffects':
      // Adobe After Effects (Ae) Official Style: Deep Indigo/Magenta with Ae
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-indigo-400/30 flex-shrink-0 transition-transform ${className}`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full rounded-xl overflow-hidden shadow-inner">
            <rect width="100" height="100" rx="20" fill="#00005B" />
            <text
              x="50%"
              y="56%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#9999FF"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="48"
              fontWeight="900"
              letterSpacing="-2"
            >
              Ae
            </text>
          </svg>
        </div>
      );

    case 'capcut':
      // CapCut official iconic logo (two overlapping horizontal trapezoids / bow-tie geometry)
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-slate-700/60 flex-shrink-0 bg-black p-1.5 transition-transform ${className}`}
        >
          <svg
            viewBox="0 0 25 24"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M24.189 6.442V2.671l-4.535 2.383V4.91c.002-1.505-1.078-2.411-2.638-2.411H2.64C.993 2.5 0 3.407 0 4.91V8.72L6.354 12 0 15.316v3.8C0 20.595 1 21.5 2.64 21.5h14.373c1.56 0 2.639-.907 2.639-2.382v-.197l4.536 2.409v-3.828L13.64 12 24.19 6.443zM9.982 13.873l7.797 4.083H2.157l7.825-4.083zm7.741-7.828l-7.742 4.057-7.825-4.057h15.567z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );

    case 'photoshop':
      // Adobe Photoshop (Ps) Official Style: Deep Blue with Ps
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-sky-400/30 flex-shrink-0 transition-transform ${className}`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full rounded-xl overflow-hidden shadow-inner">
            <rect width="100" height="100" rx="20" fill="#001E36" />
            <text
              x="50%"
              y="56%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#31A8FF"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="48"
              fontWeight="900"
              letterSpacing="-2"
            >
              Ps
            </text>
          </svg>
        </div>
      );

    case 'illustrator':
      // Adobe Illustrator (Ai) Official Style: Deep Brown/Gold with Ai
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-amber-400/30 flex-shrink-0 transition-transform ${className}`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full rounded-xl overflow-hidden shadow-inner">
            <rect width="100" height="100" rx="20" fill="#330000" />
            <text
              x="50%"
              y="56%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#FF9A00"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="48"
              fontWeight="900"
              letterSpacing="-2"
            >
              Ai
            </text>
          </svg>
        </div>
      );

    case 'canva':
      // Canva official signature gradient (Cyan to Royal Purple) with custom smooth script "C"
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-cyan-400/30 flex-shrink-0 transition-transform ${className}`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full rounded-xl overflow-hidden shadow-inner">
            <defs>
              <linearGradient id="canva-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00C4CC" />
                <stop offset="50%" stopColor="#2E69FF" />
                <stop offset="100%" stopColor="#7D2AE8" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" rx="20" fill="url(#canva-gradient)" />
            {/* Signature Canva Script 'C' */}
            <path
              d="M68 36 C64 26 53 23 43 25 C31 28 22 40 22 56 C22 72 32 80 46 80 C56 80 65 74 69 66 C70 63 68 61 65 62 C60 66 53 70 45 70 C35 70 29 64 30 54 C31 43 38 33 48 32 C54 31 59 33 62 37 C64 39 67 39 68 36 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );

    case 'figma':
      // Figma official multi-color icon on sleek dark surface
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-slate-700/70 flex-shrink-0 bg-[#1E1E1E] p-2 transition-transform ${className}`}
        >
          <svg
            viewBox="0 0 38 57"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
              fill="#1ABCFE"
            />
            <path
              d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
              fill="#0ACF83"
            />
            <path
              d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
              fill="#FF7262"
            />
            <path
              d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
              fill="#F24E1E"
            />
            <path
              d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
              fill="#A259FF"
            />
          </svg>
        </div>
      );

    case 'word':
      // Microsoft Word Official Blue with Document Icon & W
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-blue-400/30 flex-shrink-0 transition-transform ${className}`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full rounded-xl overflow-hidden shadow-inner">
            <rect width="100" height="100" rx="20" fill="#185ABD" />
            {/* Sheet shadow accent */}
            <path d="M40 20 L80 20 C85 20 88 24 88 28 L88 72 C88 76 85 80 80 80 L40 80 Z" fill="#2B7CD3" opacity="0.8" />
            <rect x="12" y="24" width="48" height="52" rx="10" fill="#103F91" />
            <text
              x="36"
              y="56"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="34"
              fontWeight="900"
            >
              W
            </text>
          </svg>
        </div>
      );

    case 'excel':
      // Microsoft Excel Official Green with Spreadsheet Accent & X
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-emerald-400/30 flex-shrink-0 transition-transform ${className}`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full rounded-xl overflow-hidden shadow-inner">
            <rect width="100" height="100" rx="20" fill="#107C41" />
            {/* Sheet shadow accent */}
            <path d="M40 20 L80 20 C85 20 88 24 88 28 L88 72 C88 76 85 80 80 80 L40 80 Z" fill="#185C37" opacity="0.8" />
            <rect x="12" y="24" width="48" height="52" rx="10" fill="#0E4A28" />
            <text
              x="36"
              y="56"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="34"
              fontWeight="900"
            >
              X
            </text>
          </svg>
        </div>
      );

    case 'powerpoint':
      // Microsoft PowerPoint Official Red/Orange with Presentation Accent & P
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-orange-400/30 flex-shrink-0 transition-transform ${className}`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full rounded-xl overflow-hidden shadow-inner">
            <rect width="100" height="100" rx="20" fill="#D83B01" />
            {/* Chart shadow accent */}
            <path d="M40 20 L80 20 C85 20 88 24 88 28 L88 72 C88 76 85 80 80 80 L40 80 Z" fill="#ED5C2B" opacity="0.8" />
            <rect x="12" y="24" width="48" height="52" rx="10" fill="#A82800" />
            <text
              x="36"
              y="56"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="34"
              fontWeight="900"
            >
              P
            </text>
          </svg>
        </div>
      );

    case 'ai-tools':
      // Modern Futuristic AI Sparkle / Neural Chip Glowing Badge
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-purple-400/40 flex-shrink-0 bg-gradient-to-tr from-indigo-950 via-purple-900 to-pink-600 p-1.5 ${className}`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="ai-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="50%" stopColor="#C084FC" />
                <stop offset="100%" stopColor="#F43F5E" />
              </linearGradient>
            </defs>
            {/* 4-point star / sparkles */}
            <path
              d="M50 8 C52 32 68 48 92 50 C68 52 52 68 50 92 C48 68 32 52 8 50 C32 48 48 32 50 8 Z"
              fill="url(#ai-glow)"
            />
            <circle cx="50" cy="50" r="10" fill="#ffffff" opacity="0.9" />
            <path
              d="M24 16 C25 24 31 30 39 31 C31 32 25 38 24 46 C23 38 17 32 9 31 C17 30 23 24 24 16 Z"
              fill="#FDE047"
              opacity="0.8"
            />
          </svg>
        </div>
      );

    case 'chatgpt':
      // OpenAI / ChatGPT signature emerald-teal knot icon
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-emerald-400/40 flex-shrink-0 bg-[#10A37F] p-2 transition-transform ${className}`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );

    case 'gemini':
      // Google Gemini 4-point gradient star icon
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-blue-400/40 flex-shrink-0 bg-slate-950 p-2 transition-transform ${className}`}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="gemini-star-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="50%" stopColor="#9B72CB" />
                <stop offset="100%" stopColor="#D96570" />
              </linearGradient>
            </defs>
            <path
              d="M12 1C12 7.075 16.925 12 23 12C16.925 12 12 16.925 12 23C12 16.925 7.075 12 1 12C7.075 12 12 7.075 12 1Z"
              fill="url(#gemini-star-grad)"
            />
          </svg>
        </div>
      );

    case 'claude':
      // Anthropic Claude signature warm terracotta sunburst icon
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-orange-300/50 flex-shrink-0 bg-[#D97757] p-2 transition-transform ${className}`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2L13.3 8.2L18.4 4.1L15.1 9.8L21.5 9.2L15.8 12.1L21 15.8L14.7 14.3L16.3 20.6L12 15.7L7.7 20.6L9.3 14.3L3 15.8L8.2 12.1L2.5 9.2L8.9 9.8L5.6 4.1L10.7 8.2L12 2Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );

    case 'aistudio':
      // Google AI Studio dual-star glowing blue-cyan badge
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-sky-400/50 flex-shrink-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 p-2 transition-transform ${className}`}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M10.5 3C10.5 7.4 14.1 11 18.5 11C14.1 11 10.5 14.6 10.5 19C10.5 14.6 6.9 11 2.5 11C6.9 11 10.5 7.4 10.5 3Z"
              fill="#FFFFFF"
            />
            <path
              d="M18.5 13C18.5 15.2 20.3 17 22.5 17C20.3 17 18.5 18.8 18.5 21C18.5 18.8 16.7 17 14.5 17C16.7 17 18.5 15.2 18.5 13Z"
              fill="#BAE6FD"
            />
          </svg>
        </div>
      );

    case 'elevenlabs':
      // ElevenLabs iconic minimalist vertical twin-bars mark
      return (
        <div
          style={{ width: size, height: size }}
          className={`rounded-xl flex items-center justify-center font-black select-none shadow-md border border-slate-700/70 flex-shrink-0 bg-[#0A0A0A] p-2.5 transition-transform ${className}`}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6.5" y="3" width="4" height="18" rx="1" fill="#FFFFFF" />
            <rect x="13.5" y="3" width="4" height="18" rx="1" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case 'museai':
      return <MuseAiLogo size={size} className={className} />;

    default:
      return null;
  }
};

const MuseAiLogo: React.FC<{ size: number; className?: string }> = ({ size, className = '' }) => {
  const [imgFailed, setImgFailed] = React.useState(false);

  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-xl flex items-center justify-center select-none shadow-md border border-blue-400/40 flex-shrink-0 overflow-hidden bg-gradient-to-br from-[#0040DC] via-[#0064E0] to-[#0082FB] transition-transform ${className}`}
    >
      {!imgFailed ? (
        <img
          src="https://www.google.com/s2/favicons?domain=muse.ai&sz=128"
          alt="Muse AI original logo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain bg-white p-1"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M11 48C10 38 14 15 20.5 14C25.5 13.2 26.5 34.5 31 35C35.5 35.5 38.5 13.8 43.8 14.5C49 15.2 49.5 39 54 44"
            stroke="#FFFFFF"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 14C25.5 13.2 26.5 34.5 31 35C35.5 35.5 38.5 13.8 43.8 14.5"
            stroke="#BAE6FD"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      )}
    </div>
  );
};
