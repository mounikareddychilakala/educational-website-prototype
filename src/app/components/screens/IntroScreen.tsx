import { motion } from "motion/react";
import { BuddyMascot } from "../BuddyMascot";
import { ArrowRight, Lightbulb } from "lucide-react";

const funFacts = [
  { emoji: "🌍", text: "Your blood travels 19,000 km every day — that's half the Earth's circumference!" },
  { emoji: "💉", text: "An adult human body contains about 5 liters of blood." },
  { emoji: "⏱️", text: "Blood completes one full circuit of the body in about 60 seconds!" },
];

interface IntroScreenProps {
  userName: string;
  onNext: () => void;
}

export function IntroScreen({ userName, onNext }: IntroScreenProps) {
  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #fff8f8 0%, #e8f4ff 100%)" }}>
      <div className="max-w-4xl mx-auto px-6 py-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-block bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-semibold mb-3">
            Chapter 1 · Introduction
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">What is Blood? 🩸</h1>
          <p className="text-gray-500">Let's start our amazing journey, {userName}!</p>
        </motion.div>

        {/* Main content */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {/* Human body illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center"
          >
            <svg viewBox="0 0 200 300" width="180" height="270" fill="none">
              {/* Body silhouette */}
              <ellipse cx="100" cy="45" rx="30" ry="35" fill="#ffcdd2" stroke="#e63946" strokeWidth="2"/>
              <rect x="70" y="78" width="60" height="90" rx="15" fill="#ffcdd2" stroke="#e63946" strokeWidth="2"/>
              {/* Arms */}
              <rect x="30" y="82" width="40" height="20" rx="10" fill="#ffcdd2" stroke="#e63946" strokeWidth="2"/>
              <rect x="130" y="82" width="40" height="20" rx="10" fill="#ffcdd2" stroke="#e63946" strokeWidth="2"/>
              {/* Legs */}
              <rect x="72" y="165" width="22" height="80" rx="11" fill="#ffcdd2" stroke="#e63946" strokeWidth="2"/>
              <rect x="106" y="165" width="22" height="80" rx="11" fill="#ffcdd2" stroke="#e63946" strokeWidth="2"/>
              {/* Heart */}
              <path d="M90 110 C90 105 95 100 100 105 C105 100 110 105 110 110 C110 120 100 128 100 128 C100 128 90 120 90 110Z" fill="#e63946"/>
              {/* Veins/arteries animated dots */}
              {[
                { cx: 100, cy: 135, r: 3 },
                { cx: 85, cy: 148, r: 2.5 },
                { cx: 115, cy: 148, r: 2.5 },
                { cx: 80, cy: 165, r: 2 },
                { cx: 120, cy: 165, r: 2 },
              ].map((dot, i) => (
                <motion.circle
                  key={i}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={dot.r}
                  fill="#e63946"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.3 }}
                />
              ))}
              {/* Face details */}
              <circle cx="90" cy="40" r="4" fill="#e63946"/>
              <circle cx="110" cy="40" r="4" fill="#e63946"/>
              <path d="M88 55 Q100 62 112 55" stroke="#e63946" strokeWidth="2" strokeLinecap="round" fill="none"/>
            </svg>
            <p className="text-center text-sm text-gray-500 mt-2">Blood flows through every part of your body!</p>
          </motion.div>

          {/* Explanation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-5"
          >
            {/* Definition card */}
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-3">🔴 Blood is...</h2>
              <p className="text-gray-600 leading-relaxed">
                Blood is a <strong className="text-red-500">special liquid</strong> (connective tissue) that carries{" "}
                <strong className="text-blue-500">oxygen and nutrients</strong> throughout our body. It also removes
                waste products and protects us from diseases!
              </p>
            </div>

            {/* Mascot speech bubble */}
            <div className="bg-red-50 border-2 border-red-100 rounded-3xl p-5 flex gap-4 items-start">
              <BuddyMascot size={70} expression="thinking" />
              <div>
                <p className="text-sm font-bold text-red-600 mb-1">Buddy says:</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  "Think of blood as the body's delivery service — it picks up oxygen from the lungs and delivers it everywhere, 24 hours a day, 7 days a week!"
                </p>
              </div>
            </div>

            {/* Color info */}
            <div className="bg-white rounded-3xl shadow-lg p-5">
              <h3 className="font-bold text-gray-700 mb-3">Why is blood red?</h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-500 flex-shrink-0" />
                <p className="text-sm text-gray-600">
                  Blood gets its red color from <strong>hemoglobin</strong> — a protein in red blood cells that contains iron and binds to oxygen.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Fun facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="text-yellow-500" size={20} />
            <h2 className="text-lg font-bold text-gray-700">Amazing Fun Facts!</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {funFacts.map((fact, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-4"
              >
                <div className="text-3xl mb-2">{fact.emoji}</div>
                <p className="text-sm text-gray-700 leading-relaxed">{fact.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Next button */}
        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-xl inline-flex items-center gap-3 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
          >
            Explore Blood Components <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
