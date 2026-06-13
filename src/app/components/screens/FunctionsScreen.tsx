import { useState } from "react";
import { motion } from "motion/react";
import { BuddyMascot } from "../BuddyMascot";
import { ArrowRight, CheckCircle } from "lucide-react";

const functions = [
  { id: "oxygen", emoji: "🫁", label: "Oxygen Transport", color: "from-red-400 to-red-600", bg: "bg-red-50", border: "border-red-200", desc: "RBCs carry oxygen from lungs to every cell in the body using hemoglobin." },
  { id: "nutrients", emoji: "🥗", label: "Nutrient Delivery", color: "from-green-400 to-emerald-600", bg: "bg-green-50", border: "border-green-200", desc: "Plasma transports digested food nutrients from the intestines to body cells." },
  { id: "protection", emoji: "🛡️", label: "Disease Protection", color: "from-yellow-400 to-orange-500", bg: "bg-yellow-50", border: "border-yellow-200", desc: "White blood cells detect and destroy bacteria, viruses, and other pathogens." },
  { id: "clotting", emoji: "🩹", label: "Blood Clotting", color: "from-purple-400 to-purple-600", bg: "bg-purple-50", border: "border-purple-200", desc: "Platelets cluster at wound sites to stop bleeding and begin the repair process." },
  { id: "temp", emoji: "🌡️", label: "Temperature Regulation", color: "from-blue-400 to-cyan-500", bg: "bg-blue-50", border: "border-blue-200", desc: "Blood distributes heat evenly and regulates body temperature at ~37°C." },
  { id: "ph", emoji: "⚗️", label: "pH Balance", color: "from-pink-400 to-rose-500", bg: "bg-pink-50", border: "border-pink-200", desc: "Blood maintains the body's pH between 7.35–7.45 using buffers like bicarbonate." },
];

const matchItems = [
  { func: "Oxygen Transport", answer: "Red Blood Cells" },
  { func: "Fighting Infections", answer: "White Blood Cells" },
  { func: "Stopping Bleeding", answer: "Platelets" },
  { func: "Carrying Nutrients", answer: "Plasma" },
];

const options = ["Red Blood Cells", "White Blood Cells", "Platelets", "Plasma"];

interface FunctionsScreenProps {
  onNext: () => void;
}

export function FunctionsScreen({ onNext }: FunctionsScreenProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const handleSelect = (func: string, answer: string) => {
    if (checked) return;
    setAnswers((prev) => ({ ...prev, [func]: answer }));
  };

  const allAnswered = matchItems.every((m) => answers[m.func]);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #fff0f8 0%, #f0f8ff 100%)" }}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-block bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-sm font-semibold mb-3">
            Chapter 3 · Functions
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">What Does Blood Do? ⚡</h1>
          <p className="text-gray-500">Blood has 6 amazing functions — let's explore them all!</p>
        </motion.div>

        {/* Function cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {functions.map((fn, i) => (
            <motion.div
              key={fn.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className={`${fn.bg} border-2 ${fn.border} rounded-3xl p-6 shadow-lg`}
            >
              <div className="text-4xl mb-3">{fn.emoji}</div>
              <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${fn.color} mb-3`} />
              <h3 className="text-lg font-bold text-gray-800 mb-2">{fn.label}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{fn.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Matching activity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-3xl shadow-xl p-8 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <BuddyMascot size={60} expression="thinking" />
            <div>
              <h2 className="text-xl font-bold text-gray-800">Quick Match Activity! 🎯</h2>
              <p className="text-sm text-gray-500">Match each function to the right blood component</p>
            </div>
          </div>

          <div className="space-y-4">
            {matchItems.map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="bg-gray-50 rounded-xl px-4 py-2 text-sm font-semibold text-gray-700 w-52 flex-shrink-0">
                  {item.func}
                </div>
                <span className="text-gray-400 hidden sm:block">→</span>
                <div className="flex flex-wrap gap-2">
                  {options.map((opt) => {
                    const selected = answers[item.func] === opt;
                    const correct = checked && opt === item.answer;
                    const wrong = checked && selected && opt !== item.answer;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleSelect(item.func, opt)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border-2 transition-all cursor-pointer ${
                          correct ? "bg-green-100 border-green-400 text-green-700" :
                          wrong ? "bg-red-100 border-red-400 text-red-700" :
                          selected ? "bg-blue-100 border-blue-400 text-blue-700" :
                          "bg-gray-50 border-gray-200 text-gray-600 hover:border-blue-300"
                        }`}
                      >
                        {correct && "✅ "}{wrong && "❌ "}{opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {allAnswered && !checked && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setChecked(true)}
              className="mt-5 px-6 py-3 bg-blue-500 text-white rounded-xl font-bold text-sm cursor-pointer hover:bg-blue-600 transition-colors"
            >
              Check Answers ✓
            </motion.button>
          )}

          {checked && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 bg-green-50 border-2 border-green-200 rounded-2xl p-4 flex items-center gap-3"
            >
              <CheckCircle className="text-green-500" size={24} />
              <div>
                <p className="font-bold text-green-700">Great job! 🎉</p>
                <p className="text-sm text-green-600">You're learning so fast! Keep going!</p>
              </div>
            </motion.div>
          )}
        </motion.div>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-xl inline-flex items-center gap-3 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
          >
            See Blood Circulation <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
