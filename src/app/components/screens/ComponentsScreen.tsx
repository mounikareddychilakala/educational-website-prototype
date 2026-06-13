import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, X } from "lucide-react";

const components = [
  {
    id: "rbc",
    name: "Red Blood Cells",
    abbr: "RBC",
    emoji: "🔴",
    color: "from-red-400 to-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
    tagColor: "bg-red-500",
    count: "4.5–5.5 million per µL",
    role: "Carry oxygen",
    detail: "Red blood cells (erythrocytes) are disc-shaped cells that carry oxygen from the lungs to all body tissues. They contain hemoglobin — the iron-rich protein that binds oxygen and gives blood its red color.",
    facts: ["Live for about 120 days", "Most abundant blood cell", "Made in bone marrow", "No nucleus — more room for hemoglobin!"],
    illustration: "🩸"
  },
  {
    id: "wbc",
    name: "White Blood Cells",
    abbr: "WBC",
    emoji: "🟡",
    color: "from-yellow-400 to-orange-500",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    tagColor: "bg-yellow-500",
    count: "4,500–11,000 per µL",
    role: "Fight germs",
    detail: "White blood cells (leukocytes) are the body's immune defenders. They recognize and destroy bacteria, viruses, and other foreign invaders. There are several types: neutrophils, lymphocytes, monocytes, eosinophils, and basophils.",
    facts: ["The body's soldiers!", "Can change shape to squeeze through vessel walls", "Some live only hours, others for years", "Increase in number during infections"],
    illustration: "🛡️"
  },
  {
    id: "platelets",
    name: "Platelets",
    abbr: "PLT",
    emoji: "🟤",
    color: "from-purple-400 to-pink-500",
    bg: "bg-purple-50",
    border: "border-purple-200",
    tagColor: "bg-purple-500",
    count: "150,000–400,000 per µL",
    role: "Stop bleeding",
    detail: "Platelets (thrombocytes) are tiny cell fragments that rush to the site of a wound and clump together to form a plug, stopping bleeding. They also release chemicals that help create a fibrin clot.",
    facts: ["Smallest blood component", "Live only 5–9 days", "Key to blood clotting", "Help heal wounds"],
    illustration: "🩹"
  },
  {
    id: "plasma",
    name: "Plasma",
    abbr: "PLZ",
    emoji: "🔵",
    color: "from-blue-400 to-cyan-500",
    bg: "bg-blue-50",
    border: "border-blue-200",
    tagColor: "bg-blue-500",
    count: "55% of blood volume",
    role: "Carries nutrients",
    detail: "Plasma is the liquid part of blood — a straw-yellow fluid that makes up 55% of blood volume. It transports blood cells, nutrients, hormones, and waste products throughout the body.",
    facts: ["90% water", "Contains proteins, hormones, electrolytes", "Carries antibodies", "Used to make medicines"],
    illustration: "💧"
  },
];

interface ComponentsScreenProps {
  onNext: () => void;
}

export function ComponentsScreen({ onNext }: ComponentsScreenProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedComp = components.find((c) => c.id === selected);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #f8faff 0%, #fff8f8 100%)" }}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold mb-3">
            Chapter 2 · Components
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">Blood Components 🔬</h1>
          <p className="text-gray-500">Tap any card to learn more about each component!</p>
        </motion.div>

        {/* Composition bar */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          className="bg-white rounded-2xl shadow-lg p-5 mb-8"
        >
          <p className="text-sm font-bold text-gray-600 mb-3">Blood Composition at a Glance</p>
          <div className="flex rounded-xl overflow-hidden h-8">
            <div className="bg-gradient-to-r from-blue-400 to-cyan-400 flex items-center justify-center text-white text-xs font-bold" style={{ width: "55%" }}>Plasma 55%</div>
            <div className="bg-gradient-to-r from-red-400 to-red-500 flex items-center justify-center text-white text-xs font-bold" style={{ width: "44%" }}>RBC 44%</div>
            <div className="bg-gradient-to-r from-yellow-400 to-purple-400 flex items-center justify-center text-white text-xs font-bold" style={{ width: "1%" }}></div>
          </div>
          <div className="flex gap-4 mt-3 flex-wrap">
            {["Plasma 55%", "RBC 44%", "WBC + Platelets 1%"].map((l, i) => (
              <span key={i} className="text-xs text-gray-500 flex items-center gap-1">
                <span className={`w-3 h-3 rounded-sm inline-block ${i === 0 ? "bg-blue-400" : i === 1 ? "bg-red-500" : "bg-yellow-400"}`} />
                {l}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {components.map((comp, i) => (
            <motion.button
              key={comp.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(comp.id)}
              className={`${comp.bg} border-2 ${comp.border} rounded-3xl p-6 text-left shadow-lg cursor-pointer w-full`}
            >
              <div className="text-5xl mb-3">{comp.illustration}</div>
              <span className={`${comp.tagColor} text-white text-xs font-bold px-2 py-0.5 rounded-full`}>{comp.abbr}</span>
              <h3 className="text-lg font-bold text-gray-800 mt-2 mb-1">{comp.name}</h3>
              <p className="text-sm text-gray-600">{comp.role}</p>
              <div className={`mt-3 h-1 rounded-full bg-gradient-to-r ${comp.color}`} />
              <p className="text-xs text-gray-400 mt-2">Tap to learn more →</p>
            </motion.button>
          ))}
        </div>

        {/* Detail Modal */}
        <AnimatePresence>
          {selected && selectedComp && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className={`${selectedComp.bg} border-2 ${selectedComp.border} rounded-3xl p-8 max-w-lg w-full shadow-2xl`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-5xl mb-2">{selectedComp.illustration}</div>
                    <h2 className="text-2xl font-black text-gray-800">{selectedComp.name}</h2>
                    <p className="text-sm text-gray-500">{selectedComp.count}</p>
                  </div>
                  <button onClick={() => setSelected(null)} className="p-2 rounded-full bg-white shadow cursor-pointer">
                    <X size={18} />
                  </button>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">{selectedComp.detail}</p>
                <div className="grid grid-cols-2 gap-2">
                  {selectedComp.facts.map((fact, i) => (
                    <div key={i} className="bg-white rounded-xl p-3 text-xs text-gray-600 font-medium shadow-sm">
                      ✅ {fact}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-xl inline-flex items-center gap-3 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
          >
            Explore Blood Functions <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
