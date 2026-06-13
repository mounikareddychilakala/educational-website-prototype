import { motion } from "motion/react";
import { ArrowRight, Heart, CheckCircle, AlertCircle } from "lucide-react";

const whyDonate = [
  { emoji: "❤️", title: "Save 3 Lives", desc: "One donation can save up to 3 different lives by separating into components." },
  { emoji: "🏥", title: "Critical Need", desc: "Someone needs blood every 2 seconds. Blood cannot be manufactured — only donated." },
  { emoji: "🌟", title: "Feel Great", desc: "Donating blood burns about 650 calories and gives you a health checkup!" },
];

const canDonate = [
  "Aged 18–65 years",
  "Weight above 50 kg",
  "Good general health",
  "Hemoglobin ≥ 12.5 g/dL",
  "No major illness recently",
  "Not donated in last 3 months",
];

const cannotDonate = [
  "Pregnant or recently delivered",
  "Blood-borne infections (HIV, Hepatitis)",
  "Under certain medications",
  "Recent surgery or tattoo (<6 months)",
  "Active cold or fever",
];

const benefits = [
  { emoji: "🩺", title: "Free Health Check", desc: "Blood pressure, hemoglobin, and infection screening" },
  { emoji: "❤️", title: "Heart Health", desc: "Regular donation reduces risk of heart disease" },
  { emoji: "🔄", title: "Cell Renewal", desc: "Body produces fresh new blood cells after donation" },
  { emoji: "😊", title: "Feel Good", desc: "Psychological boost from helping save lives" },
];

interface DonationScreenProps {
  onNext: () => void;
}

export function DonationScreen({ onNext }: DonationScreenProps) {
  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #fff0f0 0%, #fff8f0 100%)" }}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-block bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-semibold mb-3">
            Chapter 7 · Blood Donation
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">Become a Hero 🦸</h1>
          <p className="text-gray-500">Learn how blood donation saves lives!</p>
        </motion.div>

        {/* Hero banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl shadow-2xl mb-10 overflow-hidden"
          style={{ background: "linear-gradient(135deg, #e63946 0%, #c1121f 100%)" }}
        >
          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            {/* Superhero SVG illustration */}
            <div className="flex-shrink-0">
              <svg viewBox="0 0 200 220" width="160" height="176">
                {/* Cape */}
                <path d="M60 80 C20 120 15 180 40 210 L100 200 L160 210 C185 180 180 120 140 80 Z" fill="#c1121f" opacity="0.8"/>
                {/* Body */}
                <rect x="70" y="90" width="60" height="80" rx="20" fill="#ff6b6b"/>
                {/* Head */}
                <circle cx="100" cy="65" r="35" fill="#ffcdd2"/>
                {/* Mask */}
                <ellipse cx="100" cy="60" rx="30" ry="18" fill="#e63946"/>
                {/* Eyes */}
                <circle cx="88" cy="58" r="6" fill="white"/>
                <circle cx="112" cy="58" r="6" fill="white"/>
                <circle cx="89" cy="59" r="3" fill="#1a1a2e"/>
                <circle cx="113" cy="59" r="3" fill="#1a1a2e"/>
                {/* Smile */}
                <path d="M88 75 Q100 85 112 75" stroke="#e63946" strokeWidth="2" fill="none" strokeLinecap="round"/>
                {/* Blood drop on chest */}
                <path d="M100 108 C100 108 90 120 90 126 C90 132 95 136 100 136 C105 136 110 132 110 126 C110 120 100 108 100 108Z" fill="white"/>
                {/* Arms up */}
                <path d="M70 100 C50 80 30 70 20 65" stroke="#ff6b6b" strokeWidth="12" strokeLinecap="round" fill="none"/>
                <path d="M130 100 C150 80 170 70 180 65" stroke="#ff6b6b" strokeWidth="12" strokeLinecap="round" fill="none"/>
                <circle cx="20" cy="64" r="8" fill="#ff6b6b"/>
                <circle cx="180" cy="64" r="8" fill="#ff6b6b"/>
                {/* Legs */}
                <rect x="75" y="168" width="18" height="45" rx="9" fill="#ff6b6b"/>
                <rect x="107" y="168" width="18" height="45" rx="9" fill="#ff6b6b"/>
                {/* Stars */}
                <text x="40" y="40" fontSize="20">⭐</text>
                <text x="148" y="35" fontSize="16">✨</text>
              </svg>
            </div>
            <div className="text-white text-center md:text-left">
              <h2 className="text-3xl font-black mb-4">One Donation Can Save Up To 3 Lives!</h2>
              <p className="text-red-100 text-lg leading-relaxed mb-6">
                When you donate blood, it's separated into red cells, plasma, and platelets — each going to a different patient in need.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {["🩸 Red Cells", "💧 Plasma", "🔵 Platelets"].map((item) => (
                  <span key={item} className="bg-white/20 rounded-full px-4 py-1.5 text-sm font-semibold">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Why donate */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {whyDonate.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-white rounded-3xl shadow-lg p-6 text-center"
            >
              <div className="text-5xl mb-3">{item.emoji}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Who can / cannot donate */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-green-50 border-2 border-green-200 rounded-3xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="text-green-500" size={22} />
              <h3 className="text-lg font-bold text-gray-800">Who CAN Donate?</h3>
            </div>
            <ul className="space-y-2">
              {canDonate.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500 font-bold">✓</span> {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-red-50 border-2 border-red-200 rounded-3xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="text-red-500" size={22} />
              <h3 className="text-lg font-bold text-gray-800">Who CANNOT Donate?</h3>
            </div>
            <ul className="space-y-2">
              {cannotDonate.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-red-500 font-bold">✗</span> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-3xl shadow-xl p-7 mb-8"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
            <Heart className="text-red-500" size={22} fill="currentColor" /> Benefits of Donating Blood
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map((b, i) => (
              <div key={i} className="bg-red-50 rounded-2xl p-4 text-center">
                <div className="text-3xl mb-2">{b.emoji}</div>
                <h4 className="font-bold text-gray-800 text-sm mb-1">{b.title}</h4>
                <p className="text-xs text-gray-600">{b.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-xl inline-flex items-center gap-3 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
          >
            Emergency Scenario <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
