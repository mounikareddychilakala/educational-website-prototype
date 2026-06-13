import { motion } from "motion/react";

interface BuddyMascotProps {
  size?: number;
  expression?: "happy" | "excited" | "thinking" | "celebrating";
  speech?: string;
  className?: string;
}

export function BuddyMascot({ size = 120, expression = "happy", speech, className = "" }: BuddyMascotProps) {
  const eyeY = expression === "thinking" ? 42 : 44;
  const mouthPath =
    expression === "excited"
      ? "M 60 62 Q 75 75 90 62"
      : expression === "celebrating"
      ? "M 55 62 Q 75 80 95 62"
      : "M 62 65 Q 75 75 88 65";

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 150 170" fill="none" xmlns="http://www.w3.org/2000/svg" width={size} height={size}>
          {/* Drop shadow */}
          <ellipse cx="75" cy="162" rx="35" ry="6" fill="rgba(0,0,0,0.1)" />

          {/* Main body - blood drop shape */}
          <path
            d="M75 15 C75 15 30 65 30 105 C30 130 50 148 75 148 C100 148 120 130 120 105 C120 65 75 15 75 15 Z"
            fill="url(#buddyGrad)"
          />

          {/* Shine highlight */}
          <path
            d="M55 40 C55 40 45 60 44 75 C43 82 46 88 52 88 C58 88 62 82 63 75 C65 62 60 44 55 40 Z"
            fill="rgba(255,255,255,0.3)"
          />

          {/* Eyes */}
          <circle cx="60" cy={eyeY} r="10" fill="white" />
          <circle cx="90" cy={eyeY} r="10" fill="white" />
          <circle cx="62" cy={eyeY + 2} r="5" fill="#1a1a2e" />
          <circle cx="92" cy={eyeY + 2} r="5" fill="#1a1a2e" />
          <circle cx="64" cy={eyeY} r="2" fill="white" />
          <circle cx="94" cy={eyeY} r="2" fill="white" />

          {/* Cheeks */}
          <circle cx="48" cy="58" r="8" fill="rgba(255,150,150,0.4)" />
          <circle cx="102" cy="58" r="8" fill="rgba(255,150,150,0.4)" />

          {/* Mouth */}
          <path d={mouthPath} stroke="#1a1a2e" strokeWidth="3" strokeLinecap="round" fill="none" />

          {expression === "celebrating" && (
            <>
              <text x="20" y="30" fontSize="16" fill="#ffd166">⭐</text>
              <text x="110" y="35" fontSize="14" fill="#ffd166">✨</text>
              <text x="125" y="65" fontSize="12" fill="#06d6a0">🎉</text>
            </>
          )}

          {/* Arms */}
          {expression === "celebrating" ? (
            <>
              <path d="M35 90 C20 75 15 65 20 58" stroke="#e63946" strokeWidth="8" strokeLinecap="round" fill="none" />
              <path d="M115 90 C130 75 135 65 130 58" stroke="#e63946" strokeWidth="8" strokeLinecap="round" fill="none" />
              <circle cx="20" cy="57" r="5" fill="#e63946" />
              <circle cx="130" cy="57" r="5" fill="#e63946" />
            </>
          ) : (
            <>
              <path d="M35 100 C20 95 15 88 18 82" stroke="#e63946" strokeWidth="7" strokeLinecap="round" fill="none" />
              <path d="M115 100 C130 95 135 88 132 82" stroke="#e63946" strokeWidth="7" strokeLinecap="round" fill="none" />
              <circle cx="18" cy="81" r="5" fill="#e63946" />
              <circle cx="132" cy="81" r="5" fill="#e63946" />
            </>
          )}

          <defs>
            <linearGradient id="buddyGrad" x1="40" y1="15" x2="110" y2="148" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff6b6b" />
              <stop offset="100%" stopColor="#e63946" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {speech && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="absolute -top-2 left-full ml-3 bg-white border-2 border-red-200 rounded-2xl rounded-tl-none px-4 py-2 shadow-lg max-w-[200px] z-10"
          style={{ minWidth: 140 }}
        >
          <p className="text-xs text-gray-700 leading-relaxed">{speech}</p>
          <div
            className="absolute -left-3 top-3 w-3 h-3 bg-white border-l-2 border-b-2 border-red-200"
            style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
          />
        </motion.div>
      )}
    </div>
  );
}
