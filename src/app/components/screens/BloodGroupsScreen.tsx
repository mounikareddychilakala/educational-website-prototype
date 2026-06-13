import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Star } from "lucide-react";

const bloodGroups = [
  { type: "A+", color: "from-red-400 to-red-600", bg: "bg-red-50", border: "border-red-200", population: "30%", canDonateTo: "A+, AB+", canReceiveFrom: "A+, A-, O+, O-", fact: "Most common group after O+", rh: true },
  { type: "A-", color: "from-red-300 to-red-500", bg: "bg-rose-50", border: "border-rose-200", population: "6%", canDonateTo: "A+, A-, AB+, AB-", canReceiveFrom: "A-, O-", fact: "Can donate to all A and AB types", rh: false },
  { type: "B+", color: "from-blue-400 to-blue-600", bg: "bg-blue-50", border: "border-blue-200", population: "9%", canDonateTo: "B+, AB+", canReceiveFrom: "B+, B-, O+, O-", fact: "Common in South and East Asia", rh: true },
  { type: "B-", color: "from-blue-300 to-blue-500", bg: "bg-sky-50", border: "border-sky-200", population: "2%", canDonateTo: "B+, B-, AB+, AB-", canReceiveFrom: "B-, O-", fact: "Rare but versatile donor", rh: false },
  { type: "AB+", color: "from-purple-400 to-purple-600", bg: "bg-purple-50", border: "border-purple-200", population: "3%", canDonateTo: "AB+ only", canReceiveFrom: "All groups", fact: "Universal recipient!", rh: true },
  { type: "AB-", color: "from-purple-300 to-pink-500", bg: "bg-fuchsia-50", border: "border-fuchsia-200", population: "1%", canDonateTo: "All AB types", canReceiveFrom: "A-, B-, AB-, O-", fact: "Rarest common blood group", rh: false },
  { type: "O+", color: "from-orange-400 to-red-500", bg: "bg-orange-50", border: "border-orange-200", population: "38%", canDonateTo: "A+, B+, O+, AB+", canReceiveFrom: "O+, O-", fact: "Most common blood group globally", rh: true },
  { type: "O-", color: "from-red-600 to-red-800", bg: "bg-red-100", border: "border-red-300", population: "7%", canDonateTo: "Everyone!", canReceiveFrom: "O- only", fact: "Universal Donor 🦸", rh: false, universal: true },
];

interface BloodGroupsScreenProps {
  onNext: () => void;
}

export function BloodGroupsScreen({ onNext }: BloodGroupsScreenProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const sel = bloodGroups.find((g) => g.type === selected);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #fef3c7 0%, #fff0f0 100%)" }}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-semibold mb-3">
            Chapter 5 · Blood Groups
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">Blood Groups 🅰️</h1>
          <p className="text-gray-500">Tap any blood group card to explore compatibility!</p>
        </motion.div>

        {/* ABO system explanation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-lg p-6 mb-8"
        >
          <h2 className="text-lg font-bold text-gray-800 mb-3">The ABO + Rh System 🧬</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Blood groups are determined by <strong>antigens</strong> on red blood cells. The ABO system classifies blood into A, B, AB, or O based on which antigens are present.
            The <strong>Rh factor</strong> (positive/negative) depends on whether the Rh antigen is present. This gives us 8 main blood groups!
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <div className="flex items-center gap-2 bg-red-50 rounded-xl px-3 py-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-xs text-gray-600">Rh+ = Rh antigen present</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <span className="text-xs text-gray-600">Rh- = No Rh antigen</span>
            </div>
          </div>
        </motion.div>

        {/* Blood group cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {bloodGroups.map((group, i) => (
            <motion.button
              key={group.type}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelected(selected === group.type ? null : group.type)}
              className={`${group.bg} border-2 ${selected === group.type ? "border-red-500 shadow-xl" : group.border} rounded-3xl p-5 text-center cursor-pointer transition-all relative`}
            >
              {group.universal && (
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 rounded-full p-1">
                  <Star size={14} fill="currentColor" />
                </div>
              )}
              {/* Drop icon */}
              <div className="flex justify-center mb-2">
                <svg viewBox="0 0 50 60" width="40" height="48">
                  <path d="M25 5 C25 5 5 28 5 40 C5 52 14 58 25 58 C36 58 45 52 45 40 C45 28 25 5 25 5Z"
                    fill={`url(#grad${group.type.replace("+", "p").replace("-", "m")})`} />
                  <text x="25" y="42" textAnchor="middle" fontSize="14" fill="white" fontWeight="bold">{group.type}</text>
                  <defs>
                    <linearGradient id={`grad${group.type.replace("+", "p").replace("-", "m")}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor={group.type.startsWith("A") ? "#f87171" : group.type.startsWith("B") ? "#60a5fa" : group.type.startsWith("O") ? "#fb923c" : "#a78bfa"} />
                      <stop offset="100%" stopColor={group.type.startsWith("A") ? "#dc2626" : group.type.startsWith("B") ? "#2563eb" : group.type.startsWith("O") ? "#dc2626" : "#7c3aed"} />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <p className="text-xs text-gray-500 font-medium">{group.population} of people</p>
              {group.universal && (
                <p className="text-xs text-yellow-700 font-bold mt-1">Universal Donor!</p>
              )}
            </motion.button>
          ))}
        </div>

        {/* Detail panel */}
        {sel && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`${sel.bg} border-2 ${sel.border} rounded-3xl shadow-xl p-7 mb-8`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${sel.color} flex items-center justify-center text-white font-black text-xl shadow-lg`}>
                {sel.type}
              </div>
              <div>
                <h2 className="text-2xl font-black text-gray-800">Blood Type {sel.type}</h2>
                <p className="text-sm text-gray-500">Found in {sel.population} of the global population</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-4">
                <p className="text-xs font-bold text-gray-500 mb-1">CAN DONATE TO</p>
                <p className="text-sm font-semibold text-green-600">{sel.canDonateTo}</p>
              </div>
              <div className="bg-white rounded-2xl p-4">
                <p className="text-xs font-bold text-gray-500 mb-1">CAN RECEIVE FROM</p>
                <p className="text-sm font-semibold text-blue-600">{sel.canReceiveFrom}</p>
              </div>
              <div className="bg-white rounded-2xl p-4">
                <p className="text-xs font-bold text-gray-500 mb-1">FUN FACT</p>
                <p className="text-sm font-semibold text-purple-600">💡 {sel.fact}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* O- highlight */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="bg-gradient-to-r from-red-500 to-red-700 rounded-3xl shadow-xl p-6 text-white text-center mb-8"
        >
          <div className="text-4xl mb-2">🦸‍♀️</div>
          <h2 className="text-2xl font-black mb-2">O− is the Universal Donor!</h2>
          <p className="text-red-100 max-w-md mx-auto">
            O− blood can be given to <strong>anyone</strong> regardless of their blood type.
            It's the first choice in emergencies when there's no time to check blood type!
          </p>
        </motion.div>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-xl inline-flex items-center gap-3 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
          >
            Play the Matching Game <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
