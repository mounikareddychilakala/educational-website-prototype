import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, AlertTriangle } from "lucide-react";

const flowSteps = [
  { emoji: "🚨", label: "Emergency", desc: "Rahul is injured and needs B+ blood urgently", color: "bg-red-100 border-red-300" },
  { emoji: "📞", label: "Search Donor", desc: "Hospital searches the blood bank database", color: "bg-orange-100 border-orange-300" },
  { emoji: "🩸", label: "Find Match", desc: "Compatible B+ donor found nearby", color: "bg-yellow-100 border-yellow-300" },
  { emoji: "💉", label: "Transfusion", desc: "Blood transfusion begins at the hospital", color: "bg-green-100 border-green-300" },
  { emoji: "😊", label: "Save Life", desc: "Rahul recovers — a life is saved!", color: "bg-emerald-100 border-emerald-300" },
];

const question = {
  text: "Rahul has blood type B+. Which of the following blood types can he receive?",
  options: [
    { text: "A+ only", correct: false, reason: "A+ is not compatible with B+." },
    { text: "B+ and O+", correct: true, reason: "Correct! B+ can receive B+, B-, O+, and O-." },
    { text: "AB+ only", correct: false, reason: "AB+ cannot donate to B+." },
    { text: "Any blood type", correct: false, reason: "Only certain blood types are compatible." },
  ],
};

interface EmergencyScreenProps {
  onNext: () => void;
}

export function EmergencyScreen({ onNext }: EmergencyScreenProps) {
  const [flowStep, setFlowStep] = useState(-1);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [started, setStarted] = useState(false);

  const startScenario = () => {
    setStarted(true);
    let step = 0;
    setFlowStep(0);
    const interval = setInterval(() => {
      step++;
      if (step < flowSteps.length) {
        setFlowStep(step);
      } else {
        clearInterval(interval);
      }
    }, 1200);
  };

  const isCorrect = selectedAnswer !== null && question.options[selectedAnswer].correct;

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #fff8f0 0%, #f0f8ff 100%)" }}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="inline-block bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-semibold mb-3">
            Chapter 8 · Emergency Scenario
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">Emergency! 🚨</h1>
          <p className="text-gray-500">Follow the emergency blood transfusion story!</p>
        </motion.div>

        {/* Emergency alert */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1, boxShadow: started ? "0 0 0 4px rgba(230,57,70,0.3)" : "none" }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-red-500 to-red-700 rounded-3xl p-7 text-white mb-8 relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-red-400 opacity-20"
            animate={{ opacity: started ? [0.1, 0.3, 0.1] : 0.1 }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <AlertTriangle size={32} className="text-yellow-300" />
              </motion.div>
              <h2 className="text-2xl font-black">EMERGENCY ALERT</h2>
            </div>

            {/* Hospital illustration */}
            <div className="flex items-center gap-6">
              <div className="flex-shrink-0">
                <svg viewBox="0 0 120 100" width="100" height="83">
                  <rect x="20" y="30" width="80" height="65" rx="4" fill="white" opacity="0.9"/>
                  <rect x="45" y="5" width="30" height="30" rx="4" fill="white" opacity="0.9"/>
                  <text x="60" y="27" textAnchor="middle" fontSize="20" fill="#e63946">+</text>
                  <rect x="50" y="60" width="20" height="35" rx="3" fill="#e63946" opacity="0.7"/>
                  <rect x="30" y="45" width="15" height="12" rx="2" fill="#bfdbfe"/>
                  <rect x="75" y="45" width="15" height="12" rx="2" fill="#bfdbfe"/>
                  <text x="60" y="50" textAnchor="middle" fontSize="8" fill="#374151">HOSPITAL</text>
                  {/* Ambulance */}
                  <rect x="0" y="75" width="40" height="20" rx="4" fill="#ef4444"/>
                  <circle cx="8" cy="95" r="4" fill="#374151"/>
                  <circle cx="32" cy="95" r="4" fill="#374151"/>
                  <text x="20" y="88" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">🚑</text>
                </svg>
              </div>
              <div>
                <p className="text-xl font-black mb-2">"Rahul met with an accident and urgently needs B+ blood!"</p>
                <p className="text-red-100">Age: 16 · Blood Type: B+ · Status: Critical</p>
              </div>
            </div>

            {!started && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startScenario}
                className="mt-5 px-6 py-3 bg-white text-red-600 rounded-xl font-black shadow-lg cursor-pointer"
              >
                🎬 Start Emergency Scenario
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Flow diagram */}
        {started && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-xl p-7 mb-8"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">Emergency Response Flow</h2>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-2">
              {flowSteps.map((step, i) => (
                <div key={i} className="flex sm:flex-col items-center gap-2 flex-1">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: flowStep >= i ? 1 : 0.3, scale: flowStep >= i ? 1 : 0.9 }}
                    transition={{ delay: 0 }}
                    className={`border-2 rounded-2xl p-4 text-center flex-1 sm:w-full ${flowStep >= i ? step.color : "bg-gray-50 border-gray-200"}`}
                  >
                    <div className="text-3xl mb-1">{step.emoji}</div>
                    <p className="font-bold text-xs text-gray-700">{step.label}</p>
                    <p className="text-xs text-gray-500 mt-1 hidden sm:block">{step.desc}</p>
                  </motion.div>
                  {i < flowSteps.length - 1 && (
                    <motion.div
                      animate={{ opacity: flowStep > i ? 1 : 0.2 }}
                      className="text-2xl text-gray-400 sm:rotate-90"
                    >→</motion.div>
                  )}
                </div>
              ))}
            </div>

            {flowStep >= flowSteps.length - 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 text-center"
              >
                <div className="text-3xl mb-2">🎉</div>
                <p className="font-black text-emerald-700 text-lg">Life Saved! Rahul is recovering.</p>
                <p className="text-sm text-emerald-600 mt-1">Thanks to a blood donor, this emergency had a happy ending!</p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Quiz question */}
        {started && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl shadow-xl p-7 mb-8"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-2">🧠 Quick Challenge!</h2>
            <p className="text-gray-600 mb-5">{question.text}</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {question.options.map((opt, i) => {
                const isSelected = selectedAnswer === i;
                const showResult = selectedAnswer !== null;
                return (
                  <motion.button
                    key={i}
                    whileHover={!showResult ? { scale: 1.02 } : {}}
                    whileTap={!showResult ? { scale: 0.98 } : {}}
                    onClick={() => !showResult && setSelectedAnswer(i)}
                    className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                      showResult
                        ? opt.correct ? "bg-green-100 border-green-400" : isSelected ? "bg-red-100 border-red-400" : "bg-gray-50 border-gray-200 opacity-60"
                        : isSelected ? "bg-blue-100 border-blue-400" : "bg-gray-50 border-gray-200 hover:border-blue-300"
                    }`}
                  >
                    <p className="font-semibold text-sm text-gray-800">{opt.text}</p>
                    {showResult && (
                      <p className="text-xs mt-1 text-gray-600">{opt.reason}</p>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {isCorrect && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 bg-green-50 border-2 border-green-200 rounded-2xl p-4 flex items-center gap-3"
              >
                <span className="text-2xl">🎉</span>
                <p className="font-black text-green-700">Excellent! You've unlocked the next level!</p>
              </motion.div>
            )}
          </motion.div>
        )}

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-xl inline-flex items-center gap-3 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
          >
            Continue to Quiz <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
