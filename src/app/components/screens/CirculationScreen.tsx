import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Play } from "lucide-react";

const steps = [
  {
    id: 0,
    label: "Heart",
    emoji: "❤️",
    color: "#e63946",
    bg: "bg-red-100",
    position: { x: 50, y: 45 },
    title: "Step 1: The Heart Pumps",
    desc: "The heart contracts and pumps deoxygenated blood to the lungs. The right ventricle sends blood via the pulmonary artery.",
    fact: "Your heart beats about 100,000 times per day!"
  },
  {
    id: 1,
    label: "Lungs",
    emoji: "🫁",
    color: "#118ab2",
    bg: "bg-blue-100",
    position: { x: 20, y: 20 },
    title: "Step 2: Lungs Add Oxygen",
    desc: "Blood picks up oxygen in the tiny air sacs (alveoli) of the lungs, releasing carbon dioxide as waste gas you breathe out.",
    fact: "Your lungs have 480 million alveoli — that's a LOT of surface area!"
  },
  {
    id: 2,
    label: "Body",
    emoji: "🧍",
    color: "#06d6a0",
    bg: "bg-emerald-100",
    position: { x: 80, y: 20 },
    title: "Step 3: Oxygen to the Body",
    desc: "Oxygenated blood travels through arteries to all organs and tissues — brain, muscles, kidneys, and beyond. Cells use the oxygen for energy.",
    fact: "Blood can reach your brain in just 8 seconds!"
  },
  {
    id: 3,
    label: "Return",
    emoji: "🔄",
    color: "#ffd166",
    bg: "bg-yellow-100",
    position: { x: 50, y: 80 },
    title: "Step 4: Blood Returns",
    desc: "Deoxygenated blood (now carrying CO₂ waste) travels back through veins to the heart, completing the circuit. The cycle begins again!",
    fact: "Your blood travels the equivalent of Earth's circumference in one day!"
  },
];

interface CirculationScreenProps {
  onNext: () => void;
}

export function CirculationScreen({ onNext }: CirculationScreenProps) {
  const [active, setActive] = useState(-1);
  const [running, setRunning] = useState(false);
  const [bloodPos, setBloodPos] = useState(0);

  const startJourney = () => {
    setRunning(true);
    setActive(0);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < steps.length) {
        setActive(step);
        setBloodPos(step);
      } else {
        clearInterval(interval);
        setRunning(false);
      }
    }, 1800);
  };

  const reset = () => {
    setActive(-1);
    setRunning(false);
    setBloodPos(0);
  };

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #fff8f0 0%, #f0fff8 100%)" }}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-block bg-emerald-100 text-emerald-600 px-4 py-1 rounded-full text-sm font-semibold mb-3">
            Chapter 4 · Circulation
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">Blood Circulation 💓</h1>
          <p className="text-gray-500">Watch how blood travels through your body!</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Diagram */}
          <div className="bg-white rounded-3xl shadow-xl p-6 relative overflow-hidden">
            <p className="text-sm font-bold text-gray-600 mb-4 text-center">Circulatory System</p>
            <div className="relative" style={{ height: 280 }}>
              <svg viewBox="0 0 300 280" className="w-full h-full">
                {/* Flow path */}
                <path d="M150 140 C 80 140, 60 80, 60 60 C60 35 90 20 150 20 C210 20 240 35 240 60 C240 80 220 140 150 140 Z" fill="none" stroke="#e63946" strokeWidth="3" strokeDasharray="8 4" opacity="0.3"/>
                <path d="M150 140 C 80 140, 60 200, 60 220 C60 245 90 260 150 260 C210 260 240 245 240 220 C240 200 220 140 150 140 Z" fill="none" stroke="#118ab2" strokeWidth="3" strokeDasharray="8 4" opacity="0.3"/>

                {/* Heart */}
                <motion.g
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  style={{ transformOrigin: "150px 140px" }}
                >
                  <path d="M150 160 C140 148 122 142 122 128 C122 118 130 112 140 116 C144 117 148 121 150 126 C152 121 156 117 160 116 C170 112 178 118 178 128 C178 142 160 148 150 160Z" fill="#e63946"/>
                </motion.g>
                <text x="150" y="175" textAnchor="middle" fontSize="10" fill="#e63946" fontWeight="bold">Heart</text>

                {/* Lungs */}
                <ellipse cx="60" cy="60" rx="40" ry="30" fill={active >= 1 ? "#bfdbfe" : "#e5e7eb"} stroke={active >= 1 ? "#118ab2" : "#9ca3af"} strokeWidth="2"/>
                <text x="60" y="55" textAnchor="middle" fontSize="9" fill="#374151">🫁 Lungs</text>
                <text x="60" y="68" textAnchor="middle" fontSize="7" fill="#6b7280">O₂ absorbed</text>

                {/* Body organs */}
                <ellipse cx="240" cy="60" rx="40" ry="30" fill={active >= 2 ? "#d1fae5" : "#e5e7eb"} stroke={active >= 2 ? "#06d6a0" : "#9ca3af"} strokeWidth="2"/>
                <text x="240" y="55" textAnchor="middle" fontSize="9" fill="#374151">🧍 Body</text>
                <text x="240" y="68" textAnchor="middle" fontSize="7" fill="#6b7280">O₂ delivered</text>

                {/* Veins return */}
                <ellipse cx="150" cy="248" rx="50" ry="22" fill={active >= 3 ? "#fef3c7" : "#e5e7eb"} stroke={active >= 3 ? "#ffd166" : "#9ca3af"} strokeWidth="2"/>
                <text x="150" y="244" textAnchor="middle" fontSize="9" fill="#374151">🔄 Veins Return</text>
                <text x="150" y="256" textAnchor="middle" fontSize="7" fill="#6b7280">CO₂ back to heart</text>

                {/* Arrows */}
                <path d="M90 80 L120 120" stroke="#e63946" strokeWidth="2" markerEnd="url(#arrowRed)" fill="none"/>
                <path d="M178 125 L210 80" stroke="#06d6a0" strokeWidth="2" markerEnd="url(#arrowGreen)" fill="none"/>
                <path d="M210 85 L175 130" stroke="#06d6a0" strokeWidth="2" fill="none"/>
                <path d="M160 162 L155 226" stroke="#118ab2" strokeWidth="2" markerEnd="url(#arrowBlue)" fill="none"/>
                <path d="M143 226 L135 162" stroke="#ffd166" strokeWidth="2" markerEnd="url(#arrowYellow)" fill="none"/>
                <path d="M60 90 L80 128" stroke="#118ab2" strokeWidth="2" markerEnd="url(#arrowBlue)" fill="none"/>

                {/* Animated blood drop */}
                {running && (
                  <motion.circle
                    r="6"
                    fill="#e63946"
                    animate={{
                      cx: [150, 80, 240, 150, 150],
                      cy: [140, 60, 60, 248, 140],
                    }}
                    transition={{ duration: 7, ease: "easeInOut" }}
                  />
                )}

                <defs>
                  <marker id="arrowRed" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                    <path d="M0 0 L8 4 L0 8 Z" fill="#e63946"/>
                  </marker>
                  <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                    <path d="M0 0 L8 4 L0 8 Z" fill="#06d6a0"/>
                  </marker>
                  <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                    <path d="M0 0 L8 4 L0 8 Z" fill="#118ab2"/>
                  </marker>
                  <marker id="arrowYellow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                    <path d="M0 0 L8 4 L0 8 Z" fill="#ffd166"/>
                  </marker>
                </defs>
              </svg>
            </div>

            <div className="flex gap-3 justify-center mt-2">
              {!running ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startJourney}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm cursor-pointer shadow-lg"
                  style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
                >
                  <Play size={16} /> Follow the Blood Journey
                </motion.button>
              ) : (
                <button onClick={reset} className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold text-sm cursor-pointer">
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Step details */}
          <div className="flex flex-col gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                animate={{ scale: active === i ? 1.02 : 1, opacity: active === -1 || active === i ? 1 : 0.6 }}
                className={`${step.bg} rounded-2xl p-4 border-2 transition-all ${active === i ? "border-current shadow-lg" : "border-transparent"}`}
              >
                <div className="flex items-start gap-3">
                  <div className="text-3xl">{step.emoji}</div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm">{step.title}</h3>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{step.desc}</p>
                    {active === i && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xs text-yellow-700 bg-yellow-100 rounded-lg px-2 py-1 mt-2 font-medium"
                      >
                        💡 {step.fact}
                      </motion.p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-xl inline-flex items-center gap-3 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
          >
            Learn Blood Groups <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
